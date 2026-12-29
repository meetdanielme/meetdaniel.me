import assert from "node:assert/strict";
import test from "node:test";
import { formatYears } from "./work-history";

test("shows a range with an en dash and speaks it with a word", () => {
  assert.deepEqual(formatYears(2021, 2024), { visible: "2021–2024", spoken: "2021 to 2024" });
});

test("a role without an end is current", () => {
  assert.deepEqual(formatYears(2026), { visible: "2026–present", spoken: "2026 to present" });
});

test("a role within one year shows that year once", () => {
  assert.deepEqual(formatYears(2019, 2019), { visible: "2019", spoken: "2019" });
});
