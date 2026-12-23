import {describe,it,expect} from "vitest";
import {availableSceneLibrary, recommendScene, deferScene, coachAdvice, recordReflection, setGentleMode} from "../src/engine/eventDirector";
import {createInitialState} from "../src/engine/state";
import {completeScene} from "../src/engine/scenePlay";
import {loadGame,serializeGame} from "../src/engine/save";

const fresh=()=>createInitialState({displayName:"Test",avatarBase:"male",seed:780});
describe("phase nine optional event director and coaching",()=>{
  it("selects a deterministic suggestion with real time and detects the daily cap",()=>{
    const start=fresh(), first=recommendScene(start);
    expect(first).not.toBeNull();
    expect(first).toEqual(recommendScene(start));
    expect(first?.duration).toBeGreaterThanOrEqual(first?.safeMinutes??0);
    const used=completeScene(completeScene(start,"exam","safe"),"gym","safe");
    expect(recommendScene(used)).toBeNull();
    const noTime={...start,clock:{...start.clock,minuteOfDay:1439,remainingMinutes:1}};
    expect(recommendScene(noTime)).toBeNull();
  });
  it("defers without consuming time or affecting the calendar",()=>{
    const start=fresh(), first=recommendScene(start)!;
    const later=deferScene(start,first.id);
    expect(later.clock).toEqual(start.clock);
    expect(recommendScene(later)?.id).not.toBe(first.id);
    expect(()=>deferScene(start,"unknown")).toThrow();
  });
  it("recommends quiet recovery to a depleted player and preserves optional exploration",()=>{
    const start=fresh();
    const tired={...start,health:{...start.health,energy:0,fatigue:90}};
    expect(["calm-reset","quiet-day","creator-break"]).toContain(recommendScene(tired)?.id);
    expect(coachAdvice(tired).message).toMatch(/rest/);
    const gentle=setGentleMode(start,true);
    expect(availableSceneLibrary(gentle).some(e=>e.id==="race")).toBe(false);
    expect(availableSceneLibrary(gentle).some(e=>e.id==="calm-reset")).toBe(true);
    expect(availableSceneLibrary(setGentleMode(gentle,false))).toHaveLength(54);
  });
  it("records private reflections and shows supportive, outcome-linked feedback",()=>{
    const start=fresh();
    const flagged={...start,flags:{...start.flags,"scene-last-tier":"setback",lastLesson:"Try again slowly."}};
    expect(coachAdvice(flagged)).toMatchObject({lesson:"Try again slowly."});
    expect(coachAdvice(flagged).message).toMatch(/practice/);
    const note=recordReflection(flagged,"Take a break and study.");
    expect(note.flags["coach-reflection"]).toBe("Take a break and study.");
    expect(loadGame(serializeGame(note))).toEqual(note);
    expect(()=>recordReflection(start," ".repeat(4))).toThrow();
    expect(()=>recordReflection(start,"a".repeat(241))).toThrow();
  });
});
