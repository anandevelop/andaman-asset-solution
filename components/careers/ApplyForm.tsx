"use client";

/**
 * components/careers/ApplyForm.tsx
 * ─────────────────────────────────────────────────────────────────────────
 * The job application on the careers page (/[locale]/careers), in two
 * steps and a receipt:
 *
 *   1. the applicant notice and a consent tick — nothing can be typed, and
 *      no file leaves the browser, until it is given;
 *   2. seven fields: position, first and last name, email, phone,
 *      education, expected salary, and optional attachments;
 *   3. "we have your application".
 *
 * Part of the page rather than a pop-up: the position is chosen in the
 * list beside it (or in the form's own select) and the page owns which
 * one it is, so the two never disagree.
 *
 * Attachments upload as soon as they are chosen, straight to storage, and
 * the form holds only the token each upload came back with — see
 * lib/careers/files.ts for the flow and why it is shaped that way.
 * ─────────────────────────────────────────────────────────────────────────
 */

import { useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Check, CircleCheck, FileText, Loader2, Upload, X } from "lucide-react";
import { useRecaptchaToken } from "@/components/RecaptchaProvider";
import {
  EDUCATION_LEVELS,
  FILE_ACCEPT,
  FILE_TYPES,
  MAX_FILES,
  MAX_FILE_BYTES,
  applicationSchema,
  fieldErrors,
} from "@/lib/careers/fields";
import type { PublicPosition } from "@/lib/careers/positions";
import { groupByDepartment } from "@/lib/careers/group";

type Props = {
  locale: string;
  positions: PublicPosition[];
  positionId: string;
  onPositionChange: (id: string) => void;
  /** "Change": back to the list, where positions are read and chosen. */
  onChangePosition?: () => void;
  retentionMonths: number;
  hrEmail: string;
};

type Attached = { id: string; name: string; size: number; token: string | null; error: string | null };

const MB = MAX_FILE_BYTES / 1024 / 1024;

const INPUT =
  "min-h-12 w-full rounded-xs border border-ink/20 bg-white px-3.5 py-2.5 text-base text-ink outline-hidden transition-colors focus:border-ink aria-invalid:border-red-700";
const LABEL = "mb-1.5 block text-[13px] font-medium text-ink";
const BUTTON =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xs border border-ink bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-ink/85 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-ink";
const QUIET = "inline-flex items-center gap-2 py-3 text-sm text-ink/65 transition-colors hover:text-ink";

const sizeLabel = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

export default function ApplyForm({
  locale,
  positions,
  positionId,
  onPositionChange,
  onChangePosition,
  retentionMonths,
  hrEmail,
}: Props) {
  const t = useTranslations("careers.form");
  const tTypes = useTranslations("careers.types");
  const tCareers = useTranslations("careers");
  const getRecaptchaToken = useRecaptchaToken();
  const box = useRef<HTMLElement>(null);
  const titleId = useId();

  const [step, setStep] = useState<"notice" | "form" | "done">("notice");
  const [consent, setConsent] = useState(false);
  const EMPTY = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    education: "",
    expectedSalary: "",
    company: "",
  };
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<Attached[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [dropped, setDropped] = useState(0);

  /* Moving between steps brings the top of the form back into view — on a
     phone the button pressed is a screen or two below it. */
  function go(next: "notice" | "form" | "done") {
    setStep(next);
    requestAnimationFrame(() => {
      const top = box.current?.getBoundingClientRect().top ?? 0;
      if (top < 0) box.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function startAgain() {
    setValues(EMPTY);
    setErrors({});
    setFiles([]);
    setFileError(null);
    setDropped(0);
    setConsent(false);
    go("notice");
  }

  const set = (key: keyof typeof values) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };

  const message = (code: string | undefined) => {
    if (!code) return null;
    const known = ["REQUIRED", "EMAIL_INVALID", "PHONE_INVALID", "SALARY_INVALID", "CONSENT_REQUIRED", "TOO_MANY_FILES", "TYPE_NOT_ALLOWED", "TOO_LARGE", "EMPTY", "UPLOAD_FAILED", "UPLOADS_UNAVAILABLE", "RATE_LIMITED", "POSITION_CLOSED", "RECAPTCHA_FAILED"]; // prettier-ignore
    return t(`errors.${known.includes(code) ? code : "GENERIC"}` as never, { max: MAX_FILES, mb: MB } as never);
  };

  /* One file: ask for a ticket, PUT the bytes to storage, keep the token. */
  async function upload(file: File) {
    const id = crypto.randomUUID();
    const fail = (error: string) =>
      setFiles((list) => list.map((entry) => (entry.id === id ? { ...entry, error } : entry)));

    setFiles((list) => [...list, { id, name: file.name, size: file.size, token: null, error: null }]);

    if (!(file.type in FILE_TYPES)) return fail("TYPE_NOT_ALLOWED");
    if (file.size <= 0) return fail("EMPTY");
    if (file.size > MAX_FILE_BYTES) return fail("TOO_LARGE");

    try {
      const response = await fetch("/api/careers/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: file.name, contentType: file.type, size: file.size }),
      });
      const ticket = (await response.json().catch(() => null)) as
        | { ok: true; uploadUrl: string; headers: Record<string, string>; token: string; name: string }
        | { ok: false; error: string }
        | null;
      if (!ticket || !ticket.ok) return fail(ticket?.error ?? "UPLOAD_FAILED");

      const put = await fetch(ticket.uploadUrl, { method: "PUT", headers: ticket.headers, body: file });
      if (!put.ok) return fail("UPLOAD_FAILED");

      setFiles((list) =>
        list.map((entry) => (entry.id === id ? { ...entry, name: ticket.name, token: ticket.token } : entry)),
      );
    } catch {
      fail("UPLOAD_FAILED");
    }
  }

  function addFiles(chosen: FileList | null) {
    if (!chosen) return;
    setFileError(null);
    const room = MAX_FILES - files.filter((file) => !file.error).length;
    const picked = [...chosen];
    if (picked.length > room) setFileError("TOO_MANY_FILES");
    picked.slice(0, Math.max(0, room)).forEach((file) => void upload(file));
  }

  const uploading = files.some((file) => !file.token && !file.error);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (sending || uploading) return;

    const payload = {
      ...values,
      positionId,
      locale,
      consent,
      files: files.flatMap((file) => (file.token ? [file.token] : [])),
    };
    const checked = applicationSchema.safeParse(payload);
    if (!checked.success) {
      setErrors(fieldErrors(checked.error));
      return;
    }

    setSending(true);
    setErrors({});
    try {
      const recaptchaToken = await getRecaptchaToken("job_application");
      const response = await fetch("/api/careers/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, recaptchaToken: recaptchaToken ?? undefined }),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok: true; droppedFiles?: number }
        | { ok: false; error: string; fields?: Record<string, string> }
        | null;

      if (result?.ok) {
        setDropped(result.droppedFiles ?? 0);
        go("done");
      } else if (result && result.error === "VALIDATION_FAILED" && result.fields) {
        setErrors(result.fields);
      } else {
        setErrors({ form: result?.error ?? "GENERIC" });
      }
    } catch {
      setErrors({ form: "GENERIC" });
    } finally {
      setSending(false);
    }
  }

  const position = positions.find((entry) => entry.id === positionId);
  const attachedCount = files.filter((file) => file.token).length;

  type Key = keyof typeof values | "positionId";
  const field = (key: Key, label: React.ReactNode, input: React.ReactNode) => (
    <div>
      <label htmlFor={`apply-${key}`} className={LABEL}>
        {label}
      </label>
      {input}
      {errors[key] && (
        <p id={`apply-${key}-error`} className="mt-1 text-xs text-red-800">
          {message(errors[key])}
        </p>
      )}
    </div>
  );
  const describe = (key: Key) => ({
    id: `apply-${key}`,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `apply-${key}-error` : undefined,
  });

  return (
    <section
      ref={box}
      id="apply"
      aria-labelledby={titleId}
      className="scroll-mt-24 rounded-xs border border-ink/10 bg-white text-ink shadow-[0_24px_60px_-36px_rgba(0,0,0,0.35)] lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto"
    >
      {step !== "done" && (
        <header className="border-b border-ink/10 px-5 pb-5 pt-5 sm:px-6">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 id={titleId} className="mt-2 text-2xl font-light leading-tight text-ink">
            {t("title")}
          </h2>

          {position && (
            <div className="mt-4 flex items-center gap-3 rounded-xs bg-surface-muted px-3.5 py-3">
              <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-ink" />
              <div className="min-w-0 flex-1">
                <p className="text-xs text-ink/65">{t("picked")}</p>
                <p className="truncate text-[15px] font-medium text-ink">{position.title}</p>
                <p className="truncate text-xs text-ink/65">
                  {[position.department, tTypes(position.employmentType), position.location].filter(Boolean).join(" · ")}
                </p>
              </div>
              {onChangePosition && (
                <button
                  type="button"
                  onClick={onChangePosition}
                  className="min-h-8 shrink-0 text-[13px] text-ink/65 underline underline-offset-4 hover:text-ink"
                >
                  {t("change")}
                </button>
              )}
            </div>
          )}

          {/* Two steps as a bar: what is done, what is next. */}
          <ol className="mt-4 grid grid-cols-2 gap-1.5 text-xs">
            {(["notice", "form"] as const).map((name, index) => {
              const current = step === name;
              const reached = current || (step === "form" && name === "notice");
              return (
                <li key={name} aria-current={current ? "step" : undefined}>
                  <span aria-hidden className={`block h-0.5 ${reached ? "bg-ink" : "bg-ink/15"}`} />
                  <span
                    className={`mt-2 flex items-center gap-1.5 ${index === 1 ? "justify-end" : ""} ${
                      current ? "font-medium text-ink" : "text-ink/65"
                    }`}
                  >
                    {step === "form" && name === "notice" ? (
                      <Check size={12} strokeWidth={2.5} aria-hidden />
                    ) : (
                      <span aria-hidden>{index + 1} ·</span>
                    )}
                    {t(name === "notice" ? "stepNotice" : "stepForm")}
                  </span>
                </li>
              );
            })}
          </ol>
        </header>
      )}

      {step === "notice" && (
        <div className="px-5 pb-6 pt-5 sm:px-7">
          <p className="text-[0.92rem] font-light leading-relaxed text-ink/75">{t("noticeLead")}</p>

          <dl
            className="mt-4 rounded-xs border border-ink/15 bg-surface px-4 text-sm"
          >
            {(["collect", "purpose", "who", "retention", "rights"] as const).map((key) => (
              <div key={key} className="border-b border-ink/10 py-3 last:border-b-0">
                <dt className="text-[0.82rem] font-medium text-ink">{t(`notice.${key}Title`)}</dt>
                <dd className="mt-0.5 font-light leading-relaxed text-ink/75">
                  {t(`notice.${key}`, { months: retentionMonths, email: hrEmail })}
                </dd>
              </div>
            ))}
          </dl>

          <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xs border border-ink p-3.5 text-sm leading-relaxed text-ink">
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-black"
            />
            <span>{t("agree")}</span>
          </label>

          <div className="mt-5 flex sm:justify-end">
            <button type="button" disabled={!consent} onClick={() => go("form")} className={`${BUTTON} w-full sm:w-auto`}>
              {t("continue")}
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
            </button>
          </div>
        </div>
      )}

      {step === "form" && (
        <form onSubmit={submit} noValidate className="space-y-4 px-5 pb-6 pt-5 sm:px-7">
          {field(
            "positionId",
            t("position"),
            <select
              {...describe("positionId")}
              value={positionId}
              onChange={(event) => {
                onPositionChange(event.target.value);
                setErrors((current) => ({ ...current, positionId: "" }));
              }}
              className={INPUT}
            >
              {/* Grouped by department, as on the list beside the form. */}
              {groupByDepartment(positions, tCareers("otherDepartment")).map((group) => (
                <optgroup key={group.department} label={group.department}>
                  {group.positions.map((entry) => (
                    <option key={entry.id} value={entry.id}>
                      {entry.title} · {tTypes(entry.employmentType)}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>,
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            {field(
              "firstName",
              t("firstName"),
              <input {...describe("firstName")} value={values.firstName} onChange={set("firstName")} autoComplete="given-name" maxLength={80} className={INPUT} />,
            )}
            {field(
              "lastName",
              t("lastName"),
              <input {...describe("lastName")} value={values.lastName} onChange={set("lastName")} autoComplete="family-name" maxLength={80} className={INPUT} />,
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {field(
              "email",
              t("email"),
              <input {...describe("email")} type="email" inputMode="email" value={values.email} onChange={set("email")} autoComplete="email" maxLength={160} className={INPUT} />,
            )}
            {field(
              "phone",
              t("phone"),
              <input {...describe("phone")} type="tel" inputMode="tel" value={values.phone} onChange={set("phone")} autoComplete="tel" maxLength={24} className={INPUT} />,
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {field(
              "education",
              t("education"),
              <select {...describe("education")} value={values.education} onChange={set("education")} className={INPUT}>
                <option value="">{t("chooseEducation")}</option>
                {EDUCATION_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {t(`educationLevels.${level}`)}
                  </option>
                ))}
              </select>,
            )}
            {field(
              "expectedSalary",
              <>
                {t("salary")} <span className="font-normal text-ink/65">({t("salaryUnit")})</span>
              </>,
              <input
                {...describe("expectedSalary")}
                inputMode="numeric"
                value={values.expectedSalary}
                // Digits only, so "35,000" and "35000 บาท" both end up as a number.
                onChange={(event) => {
                  setValues((current) => ({ ...current, expectedSalary: event.target.value.replace(/\D/g, "").slice(0, 8) }));
                  setErrors((current) => ({ ...current, expectedSalary: "" }));
                }}
                className={INPUT}
              />,
            )}
          </div>

          {/* The honeypot. Off-screen rather than display:none, which some
              bots check for; aria-hidden and tabIndex keep people out. */}
          <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
            <label>
              Company
              <input tabIndex={-1} autoComplete="off" value={values.company} onChange={set("company")} />
            </label>
          </div>

          <div>
            <p className={LABEL}>
              {t("files")} <span className="font-normal text-ink/65">{t("filesHint")}</span>
            </p>
            <label
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                addFiles(event.dataTransfer.files);
              }}
              className="block cursor-pointer rounded-xs border border-dashed border-ink/35 bg-surface px-4 py-4 text-center text-sm text-ink/75 focus-within:border-ink"
            >
              <Upload size={20} strokeWidth={1.4} aria-hidden className="mx-auto" />
              <span className="mt-1 block">
                <span className="text-ink underline underline-offset-4">{t("chooseFile")}</span> {t("dropHint")}
              </span>
              <span className="mt-0.5 block text-xs text-ink/65">{t("fileLimits", { mb: MB, max: MAX_FILES })}</span>
              <input
                type="file"
                multiple
                accept={FILE_ACCEPT}
                className="sr-only"
                onChange={(event) => {
                  addFiles(event.target.files);
                  // So choosing the same file again after removing it fires.
                  event.target.value = "";
                }}
              />
            </label>
            {fileError && <p className="mt-1 text-xs text-red-800">{message(fileError)}</p>}

            {files.length > 0 && (
              <ul className="mt-2 space-y-1.5">
                {files.map((file) => (
                  <li key={file.id} className="rounded-xs border border-ink/15 px-3 py-2 text-[0.82rem]">
                    <div className="flex items-center gap-2.5">
                      {file.token || file.error ? (
                        <FileText size={16} strokeWidth={1.5} aria-hidden className="shrink-0" />
                      ) : (
                        <Loader2 size={16} aria-hidden className="shrink-0 animate-spin" />
                      )}
                      <span className="min-w-0 flex-1 truncate">{file.name}</span>
                      <span className="shrink-0 text-ink/65">
                        {file.token || file.error ? sizeLabel(file.size) : t("uploading")}
                      </span>
                      <button
                        type="button"
                        aria-label={t("remove", { name: file.name })}
                        onClick={() => setFiles((list) => list.filter((entry) => entry.id !== file.id))}
                        className="grid h-6 w-6 shrink-0 place-items-center text-ink/65 hover:text-ink"
                      >
                        <X size={14} aria-hidden />
                      </button>
                    </div>
                    {file.error && <p className="mt-1 text-xs text-red-800">{message(file.error)}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {errors.form && (
            <p role="alert" className="rounded-xs border border-red-800/40 bg-red-50 px-3 py-2 text-sm text-red-900">
              {message(errors.form)}
            </p>
          )}

          <div className="flex flex-col-reverse gap-x-4 gap-y-1 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" onClick={() => go("notice")} className={QUIET}>
              <ArrowLeft size={15} strokeWidth={1.5} aria-hidden />
              {t("back")}
            </button>
            <button type="submit" disabled={sending || uploading} className={BUTTON}>
              {sending ? t("submitting") : t("submit")}
              {!sending && <ArrowRight size={16} strokeWidth={1.5} aria-hidden />}
            </button>
          </div>
        </form>
      )}

      {step === "done" && (
        <div className="px-6 pb-8 pt-10 text-center sm:px-8">
          <CircleCheck size={36} strokeWidth={1.2} aria-hidden className="mx-auto" />
          <h2 id={titleId} className="mt-4 text-2xl font-light text-ink">
            {t("success.title")}
          </h2>
          <p className="mx-auto mt-2 max-w-[34ch] font-light leading-relaxed text-ink/75">{t("success.body")}</p>

          <dl className="mt-6 border-t border-ink/15 text-left text-sm">
            {(
              [
                [t("success.position"), position?.title ?? "—"],
                [t("success.name"), `${values.firstName} ${values.lastName}`.trim()],
                [t("success.attachments"), attachedCount - dropped > 0 ? t("success.fileCount", { count: attachedCount - dropped }) : t("success.none")],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 border-b border-ink/10 py-2.5">
                <dt className="text-ink/65">{label}</dt>
                <dd className="text-right">{value}</dd>
              </div>
            ))}
          </dl>

          {dropped > 0 && (
            <p className="mt-4 text-sm text-red-900">{t("success.droppedFiles", { count: dropped, email: hrEmail })}</p>
          )}

          <button type="button" onClick={startAgain} className={`${BUTTON} mt-6`}>
            {t("another")}
          </button>
        </div>
      )}
    </section>
  );
}
