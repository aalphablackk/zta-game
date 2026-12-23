import { describe, expect, it } from "vitest";
import { createInitialState } from "../src/engine/state";
import { writeSong } from "../src/engine/lifeActions";
import { getLife } from "../src/engine/lifeState";
import { loadGame, serializeGame } from "../src/engine/save";
import { musicReadiness, mentorAdvice, polishSong, runWorkshopAction, WORKSHOP_ACTIONS } from "../src/engine/musicianWorkshop";

const initial = () => createInitialState({displayName:"Alpha",avatarBase:"female",seed:13});
describe("Musician workshop", () => {
  it("runs practice, mentor and audience growth through the normal transaction", () => {
    let game = initial();
    const startingAdvice = mentorAdvice(game);
    game = runWorkshopAction(game, "workshop:vocals");
    game = runWorkshopAction(game, "workshop:mentor");
    game = runWorkshopAction(game, "workshop:content");
    expect(game.clock.remainingMinutes).toBe(1350);
    expect(game.skills.vocals).toBe(5);
    expect(getLife(game).fans).toBe(4);
    expect(getLife(game).relationships["Studio mentor"]).toBe(7);
    expect(getLife(game).memories).toContain(startingAdvice);
    expect(new Set(WORKSHOP_ACTIONS.map(a => a.id)).size).toBe(WORKSHOP_ACTIONS.length);
  });
  it("buys gear once, deducts integer cents and improves readiness", () => {
    const game = {...initial(),moneyCents:3000};
    expect(() => runWorkshopAction(initial(), "workshop:mic")).toThrow("Not enough cash");
    const next = runWorkshopAction(game, "workshop:mic");
    expect(next.moneyCents).toBe(500);
    expect(musicReadiness(next).score).toBeGreaterThan(musicReadiness(game).score);
    expect(() => runWorkshopAction(next, "workshop:mic")).toThrow("Already owned");
    expect(loadGame(serializeGame(next)).flags["music:gear:microphone"]).toBe(true);
  });
  it("requires tier, energy, remaining time and bounded track sessions", () => {
    const game = initial();
    expect(() => runWorkshopAction(game, "workshop:network")).toThrow("Reach Busker");
    expect(() => runWorkshopAction({...game, health:{...game.health,energy:0}}, "workshop:vocals")).toThrow("Rest first");
    let track = writeSong(game,"A new sound");
    const initialQuality = getLife(track).songs[0].quality;
    expect(() => polishSong(track,"song-1","produce")).toThrow("Not enough cash");
    for (let i=0;i<3;i++) track = polishSong(track,"song-1","co-write");
    expect(getLife(track).songs[0].quality).toBeGreaterThan(initialQuality);
    expect(() => polishSong(track,"song-1","co-write")).toThrow("session limit");
  });
});
