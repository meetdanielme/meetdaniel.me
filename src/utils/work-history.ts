/** "2021–2024" to look at and "2021 to 2024" to listen to. */
export function formatYears(start: number, end?: number) {
  if (end === start) return { visible: `${start}`, spoken: `${start}` };
  const last = end ?? "present";
  return { visible: `${start}–${last}`, spoken: `${start} to ${last}` };
}
