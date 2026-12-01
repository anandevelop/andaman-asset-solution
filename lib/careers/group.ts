/**
 * lib/careers/group.ts
 * Open positions grouped by department, departments in the order their
 * first position appears (HR's order on /admin/careers/positions). Shared
 * by the careers page's list and the application form's select, so the
 * two group the same way. No server code: both are client components.
 */

import type { PublicPosition } from "@/lib/careers/positions";

export function groupByDepartment(positions: PublicPosition[], other: string) {
  const groups: { department: string; positions: PublicPosition[] }[] = [];
  for (const position of positions) {
    const department = position.department?.trim() || other;
    const group = groups.find((entry) => entry.department === department);
    if (group) group.positions.push(position);
    else groups.push({ department, positions: [position] });
  }
  return groups;
}
