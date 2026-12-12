import { describe, expect, it } from "vitest";
import { advance, atCue, validCue } from "@/app/styles/vhs-aesthetic/showcase/_archive";

const cuts = [
  { tape: 0, start: 8071, end: 8073, name: "Last two seconds" },
  { tape: 1, start: 87, end: 88, name: "A single second" },
];

describe("Coastal Video cue playback", () => {
  it("switches tapes at the out point and stops at the end of the program", () => {
    const penultimate = advance(atCue(cuts, 0, true), cuts);
    expect(penultimate.position).toBe(8072);
    const next = advance(penultimate, cuts);
    expect(next).toMatchObject({ index: 1, position: 87, playing: true });
    const end = advance(next, cuts);
    expect(end).toMatchObject({ index: 1, position: 88, playing: false });
    expect(advance(end, cuts)).toEqual(end);
  });

  it("ends a single-cut review without rolling into the next tape", () => {
    const first = atCue(cuts, 0, false);
    expect(advance(advance(first, cuts), cuts)).toMatchObject({ index: 0, position: 8073, playing: false });
  });

  it("rejects damaged saved cuts while retaining the final valid frame", () => {
    expect(validCue(cuts[0])).toBe(true);
    expect(validCue({ ...cuts[0], end: 8074 })).toBe(false);
    expect(validCue({ ...cuts[1], start: 88 })).toBe(false);
    expect(validCue({ ...cuts[1], tape: -1 })).toBe(false);
  });
});
