import { describe, expect, it } from "vitest";
import { blankLike, mergeWithDefaults } from "@/lib/admin-content";

describe("admin content helpers", () => {
  it("adds new default fields (like a course fee) to saved items", () => {
    const def = { items: [{ title: "A", fee: "Contact us" }] };
    const saved = { items: [{ title: "Saved course" }] };
    expect(mergeWithDefaults(def, saved)).toEqual({ items: [{ title: "Saved course", fee: "" }] });
  });
  it("keeps the admin's removals: a saved shorter list stays short", () => {
    const def = { items: [{ t: "1" }, { t: "2" }] };
    expect(mergeWithDefaults(def, { items: [] })).toEqual({ items: [] });
  });
  it("makes blank new items", () => {
    expect(blankLike({ name: "x", items: [{ a: "b" }] })).toEqual({ name: "", items: [] });
  });
});
