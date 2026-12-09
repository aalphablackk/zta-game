# The Path Line system

The Path Line is ZTA's signature feature: a visible road from Zero to Alpha. It tells the player where they are, what is ahead, and how far they have come.

## 1. Concept
A scrolling road (horizontal on desktop, vertical on mobile) made of **nodes** connected by a line. The player's avatar marker moves along it. The next 2 to 3 nodes are visible; further ones are fogged ("???") but their tier names show, which builds anticipation.

## 2. Node types
| Type | Icon idea | Description |
|---|---|---|
| **Milestone** | ⭐ | Main-line node. Must be completed to advance. Has requirements and a challenge. |
| **Gate** | 🚪 | Tier boundary (Tier N → N+1). Requires several milestones plus stat thresholds. Big story beat and celebration. |
| **Fork** | 🔀 | Choice between branches (e.g. Musician: Performer vs Producer vs Songwriter). Choice sets flags and unlocks a branch. |
| **Side Quest** | 🎯 | Optional. Extra rewards, side challenges (racing, fighting, hustles), relationship arcs. |
| **Rest Stop** | 🏕️ | Optional recovery, reflection, Proof Wall review, mentor chat. Restores confidence/energy. |
| **Pivot Point** | 🔄 | Opportunity to change career (see CAREERS). |
| **Boss** | 👑 | High-stakes event at the end of a tier (e.g. headline show, title fight, contract negotiation). |

## 3. Node anatomy
Each node has: `id`, `title`, `type`, `tier`, `careerId`, `requirements` (skills, stats, flags, items, relationships), `challenge` (action sequence, mini-game, or event), `rewards`, `failureOutcome` (always includes Insight XP and a next step), `storyText`, `mentorLine`, `unlocks`, `next` (node ids; multiple = fork).

## 4. States
`locked` (fogged) → `available` (requirements visible, progress shown) → `in_progress` → `completed` (added to Proof Wall) or `skipped` (side nodes only).

## 5. Progress feedback
- Each available node shows a **readiness meter**: "You're 70% ready: need Performance level 3 and 1 more gig."
- Missing requirements are one click away from the action that fixes them ("Practice stage presence").
- Completing a node: celebration animation, reward summary, mentor line, Proof Wall entry.
- Gate completion: full-screen moment, tier title change, new area/UI theme unlock.

## 6. Parallel lines
Main career line plus optional **life lines** that run alongside: Relationship line, Home line (housing), Wellness line, Side-Hustle line. Players juggle them because hours are limited. The Path screen has tabs or lanes for each.

## 7. Pacing targets
- Tier 0 to 1: about 10 to 15 minutes.
- Tier 1 to 2: about 30 to 45 minutes.
- Each later tier: about 1 to 2 hours of active play (tunable).
- There is always an available node completable within 5 minutes of play.

## 8. Failure and retries
Failing a node never blocks the line. Outcomes: Insight XP, confidence adjustment (small, with a floor), a specific takeaway, and a cooldown or small cost before retry. After 2 failures, the comeback boost applies (see GAME_DESIGN Section 5).

## 9. Data sketch
```ts
type NodeType = 'milestone'|'gate'|'fork'|'side'|'rest'|'pivot'|'boss';
interface PathNode {
  id: string; careerId: string; tier: 0|1|2|3|4|5;
  type: NodeType; title: string; story: string; mentorLine?: string;
  requirements: Requirement[];
  challenge: Challenge;           // actions, event id, or minigame id
  rewards: Reward[];
  onFail: { insightXp: number; takeaway: string; cooldownHours: number };
  next: string[];                 // multiple ids = fork
  unlocks?: string[];
}
```
Path content lives in `src/content/paths/<careerId>.ts` as typed data. The engine function `getNodeStatus(state, node)` and `completeNode(state, nodeId)` stay pure.

## 10. UI notes
- Mobile-first vertical road with a sticky "Next Up" card at the bottom.
- Node tap opens a bottom sheet: story, requirements with progress, "Do it" button, mentor line.
- Respect reduced-motion settings.

## 11. Soft gates, shortcuts and free roam (so the line never feels like rails)
- **Readiness is guidance.** A node shows readiness, but the player may attempt it **under-ready** as a *Stretch attempt*: higher risk, bigger reward ("Against the odds"), and failure always yields Insight XP and a next step.
- **OR-requirements.** Nodes can list alternative ways to qualify (e.g. "Performance lv 3 **or** a mentor's recommendation **or** 200 fans").
- **Shortcuts.** In-game resources (money, favors, allies) can skip or soften steps (hire a manager, pay for studio time, borrow a friend's contact). Never real-money shortcuts.
- **Retroactive credit.** If the player already did the thing (played a paid gig), reaching that node completes it instantly with a "Already done!" flourish.
- **Personal nodes.** Players can pin custom goals that appear on the line.
- **Modes.** Guided (default), Free Roam (the line fades to a map, Next Up hidden), Challenge. Switchable anytime in Settings.
- **Off-path life.** Hustles, relationships, travel, and hobbies progress on their own lanes and can feed requirements (e.g. a racing crew helps touring logistics).

## 12. Scenes on the path
Nodes may attach scenes (`scenes: string[]`): a Boss node can be a headline-show scene; a Gate can include an interview scene; a Rest Stop can offer a practice-room scene. Scenes use the same readiness idea as nodes. See `MINIGAMES.md`.


## 12. Life-wide Path Line and time budget

The Path Line must represent more than career rank. Players may add personal nodes for health, learning, relationships, family, housing, financial stability, community, creativity, travel, hobbies and legacy. Completion should recognise different valid routes and allow retroactive credit.

Every activity attached to a node consumes explicit time from the 24-hour day (1,440 minutes including sleep). The Path Line may suggest preparation or rest, but it must not bypass the time ledger or automatically advance the personal calendar. See `SIMULATION_SPEC.md`.
