/**
 * The address in the JSON-LD (siteConfig.organization.address) is typed
 * separately from the one visitors read (siteConfig.contact.address). In
 * Dec 2026 Google was still being sent the old office, 141/4 Soi Pa Sak 1,
 * on 16 pages after the office had moved. Keep the two the same office.
 */
import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { organizationNode } from "@/lib/project-schema";

describe("organization address", () => {
  const { address } = siteConfig.organization;

  it("is the office visitors are shown", () => {
    for (const line of Object.values(siteConfig.contact.address)) {
      expect(line).toContain(address.streetAddress.split(" ")[0]);
      expect(line).toContain(address.postalCode);
    }
  });

  it("is what the JSON-LD sends", () => {
    const node = organizationNode({});
    expect(node.address).toMatchObject({ "@type": "PostalAddress", streetAddress: "9/59 Moo 4", postalCode: "83110" });
    expect(JSON.stringify(node)).not.toContain("141/4");
  });
});
