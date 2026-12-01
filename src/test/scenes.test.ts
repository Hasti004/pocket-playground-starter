import { describe, expect, it } from "vitest";
import { pickScene, scenes } from "@/lib/scenes";

describe("Picture shuffle", () => {
  it("offers between 5 and 10 pictures", () => {
    expect(scenes.length).toBeGreaterThanOrEqual(5);
    expect(scenes.length).toBeLessThanOrEqual(10);
    expect(new Set(scenes.map((s) => s.id)).size).toBe(scenes.length);
  });
  it("can start a new player on any picture", () => {
    expect(pickScene(-1, 10, () => 0)).toBe(0);
    expect(pickScene(-1, 10, () => 0.999)).toBe(9);
  });
  it("never repeats the picture just played", () => {
    for (let current = 0; current < 10; current++)
      for (let i = 0; i < 100; i++) {
        const next = pickScene(current, 10, () => i / 100);
        expect(next).not.toBe(current);
        expect(next).toBeGreaterThanOrEqual(0);
        expect(next).toBeLessThan(10);
      }
  });
});
