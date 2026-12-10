import type { GameState } from "./types";
import { performActivity } from "./activity";

export type HomeAction = {
  id: string;
  label: string;
  durationMinutes: number;
  energyCost: number;
  fatigueGain: number;
  moneyCostCents: number;
  moneyRewardCents: number;
  category: "work" | "rest" | "creative" | "social" | "learning" | "care";
  skillId?: string;
  skillXp?: number;
};

export type HomeObjectDefinition = {
  id: string;
  name: string;
  actions: HomeAction[];
};

export const HOME_OBJECTS: Record<string, HomeObjectDefinition> = {
  "bed-basic": { id: "bed-basic", name: "Bed", actions: [
    { id: "nap", label: "Take a nap", durationMinutes: 60, energyCost: -25, fatigueGain: -15, moneyCostCents: 0, moneyRewardCents: 0, category: "rest" },
    { id: "rest", label: "Rest for a while", durationMinutes: 30, energyCost: -10, fatigueGain: -8, moneyCostCents: 0, moneyRewardCents: 0, category: "rest" }
  ] },
  "wardrobe-basic": { id: "wardrobe-basic", name: "Wardrobe", actions: [
    { id: "change-outfit", label: "Change outfit", durationMinutes: 0, energyCost: 0, fatigueGain: 0, moneyCostCents: 0, moneyRewardCents: 0, category: "care" }
  ] },
  "desk-basic": { id: "desk-basic", name: "Desk", actions: [
    { id: "study", label: "Study", durationMinutes: 45, energyCost: 8, fatigueGain: 4, moneyCostCents: 0, moneyRewardCents: 0, category: "learning", skillId: "general-learning", skillXp: 5 },
    { id: "write", label: "Write", durationMinutes: 30, energyCost: 6, fatigueGain: 3, moneyCostCents: 0, moneyRewardCents: 0, category: "creative", skillId: "writing", skillXp: 4 }
  ] },
  "computer-basic": { id: "computer-basic", name: "Computer", actions: [
    { id: "learn-online", label: "Learn something", durationMinutes: 60, energyCost: 10, fatigueGain: 5, moneyCostCents: 0, moneyRewardCents: 0, category: "learning", skillId: "digital-literacy", skillXp: 6 },
    { id: "create-music", label: "Work on music", durationMinutes: 60, energyCost: 12, fatigueGain: 6, moneyCostCents: 0, moneyRewardCents: 0, category: "creative", skillId: "music-production", skillXp: 6 }
  ] },
  "sofa-basic": { id: "sofa-basic", name: "Sofa", actions: [
    { id: "relax", label: "Relax", durationMinutes: 30, energyCost: -8, fatigueGain: -6, moneyCostCents: 0, moneyRewardCents: 0, category: "rest" }
  ] }
};

export function getHomeObject(state: GameState, objectInstanceId: string) {
  const instance = state.home.objects.find((item) => item.id === objectInstanceId);
  if (!instance) throw new Error("This object is not in your home.");
  const definition = HOME_OBJECTS[instance.definitionId];
  if (!definition) throw new Error("This home object is unavailable.");
  return { instance, definition };
}

export function interactWithHome(
  state: GameState,
  objectInstanceId: string,
  actionId: string
): GameState {
  const { definition } = getHomeObject(state, objectInstanceId);
  const action = definition.actions.find((item) => item.id === actionId);
  if (!action) throw new Error("This action is not available for that object.");

  if (action.id === "change-outfit") {
    const equipped = state.identity.appearance.equipped;
    const tops = equipped.tops === "streetwear-hoodie-charcoal-01"
      ? "streetwear-hoodie-violet-01"
      : "streetwear-hoodie-charcoal-01";
    return {
      ...state,
      identity: {
        ...state.identity,
        appearance: {
          ...state.identity.appearance,
          equipped: { ...equipped, tops }
        }
      }
    };
  }

  const result = performActivity(state, {
    id: `home:${objectInstanceId}:${action.id}`,
    title: action.label,
    durationMinutes: action.durationMinutes,
    energyCost: action.energyCost,
    fatigueGain: action.fatigueGain,
    moneyCostCents: action.moneyCostCents,
    moneyRewardCents: action.moneyRewardCents,
    category: action.category,
    skillId: action.skillId,
    skillXp: action.skillXp
  });
  return result.state;
}
