# Health, Sleep, Fatigue & Wellbeing System

**Status:** Approved design baseline; implementation not started.  
**Related:** `SIMULATION_SPEC.md`, `ECONOMY_SPEC.md`, `LIFE_SYSTEMS.md`, `MINIGAMES.md`.

## 1. Design purpose

Health is a life system, not a punishment meter. It creates meaningful trade-offs and teaches sustainable pacing. The game must not stigmatise mental health, equate illness with weakness, or imply that a single stat describes a person's worth.

## 2. Separate dimensions

Track these separately rather than collapsing them into one number:
- **Physical health:** overall physical condition and recovery capacity.
- **Mental wellbeing:** emotional steadiness and access to supportive choices; never a moral score.
- **Energy:** short-term usable capacity during the current day.
- **Fatigue:** accumulated tiredness that makes effort harder.
- **Sleep duration:** hours actually slept in the 24-hour day.
- **Sleep quality:** restfulness influenced by environment, routine, stress and health.
- **Sleep debt:** accumulated unmet sleep need across days.
- **Stress:** pressure from workload, uncertainty, conflict and obligations.
- **Burnout:** sustained overload and insufficient recovery; slower to reverse than ordinary fatigue.
- **Illness/injury:** temporary conditions with severity, duration, care options and recovery.
- **Nutrition/hydration:** supportive needs and modifiers, never a punitive calorie simulator.

## 3. Sleep rules

Sleep consumes in-game hours within the 24-hour budget. A sustainable target may default to 8 hours, but quality and individual context matter. The game should allow varied schedules and caregiving realities. Sleep debt accumulates across consecutive short nights and resolves gradually; one good night does not instantly erase it.

Sleep debt and fatigue affect concentration, work quality, learning retention, stamina, reaction windows, mini-game forgiveness, mistake likelihood, relationship patience and recovery. These modifiers must be visible in readiness breakdowns. Avoid hidden dice that cause random catastrophe because the player slept poorly.

At critical exhaustion, demanding activities become unavailable or require a clearly explained safety override where appropriate. The engine may offer a forced recovery transition only when the player has exhausted safe alternatives. Forced rest must persist across reloads, saves and offline/online transitions. It must never be bypassed by refreshing, changing screens or manipulating the client clock.

## 4. Health actions and recovery

Actions include sleep, nap, rest, balanced meal, hydration, gentle movement, training, stretching, healthcare visit, counselling/support conversation, social connection and time away from overload. Effects depend on duration, consistency, resources, access and condition. No one action instantly cures chronic illness, injury or burnout.

Health care is an in-game system with costs and access constraints, but never a real-world medical instruction simulator. Provide low-cost/community options where plausible, and avoid trapping a player in unaffordable treatment with no recovery route.

## 5. Work, career and safety consequences

Career performance may be affected by attendance, quality, reliability, stamina, focus and recovery. Consequences should be progressive and contextual: coaching → documented warning → improvement plan or reduced shifts → suspension/termination only after repeated serious issues and clear prior feedback. A single missed shift, one mistake or one low-energy mini-game must not automatically end a career.

Different career archetypes have different demands. A performer may need voice/rest management; a tradesperson may need physical recovery and safe tool use; a researcher may need focus and sleep; a business owner may need stress and delegation management. Players can change career and carry transferable skills without being branded a failure.

## 6. Mental wellbeing and respectful tone

Use non-stigmatising language. Do not make depression, anxiety or disability a joke, villain trait, hidden debuff or automatic failure. Offer supportive NPCs, boundaries, rest, professional help as a narrative option, and practical next steps. Do not diagnose the player or equate in-game state with real medical conditions.

## 7. Safety and accessibility

No graphic injury depictions. Violence-themed scenes have Gentle alternatives. Players can auto-resolve, pause, use reduced-motion controls, disable sound/haptics and avoid timed challenges. The game must not force a player to replay distressing content.

## 8. Data and persistence

Persist condition IDs, severity, start day, expected review day, treatment/action history, sleep log, sleep debt, fatigue and recovery modifiers. Use deterministic transitions. Do not store real health data; all health stats are fictional game state. Cloud save access is player-scoped and versioned.

## 9. Test requirements

Test sleep debt accumulation and gradual recovery; forced-rest persistence across reload; critical-exhaustion activity blocks; health/energy bounds; non-stigmatising copy audit; safe career consequence progression; Gentle substitutions; no random permanent injury; and no duplicate treatment cost/reward after retry.
