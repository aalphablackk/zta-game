# Economy Specification

> This specification supersedes generic coin-based examples; use USD integer cents.

**Status:** Approved design baseline; implementation not started.  
**Canonical currency:** USD ($).  
**Related:** `SIMULATION_SPEC.md`, `PERSISTENCE_SPEC.md`, `CAREERS.md`, `LIFE_SYSTEMS.md`.

## 1. Currency and arithmetic

All player-facing money uses USD and standard formatting such as `$1,250.00`. Internally, store integer cents: `$1,250.00 = 125000`; `$25.50 = 2550`. Never use binary floating-point values for balances, prices, fees, interest, tax or ledger calculations. Use integer arithmetic and explicit rounding rules for percentages.

The fictional world does not have to be geographically American merely because the canonical game currency is USD. Regional currency display can be considered later as a localization feature, not a different underlying accounting system.

## 2. Economic domains

The economy covers wages/salaries, gig income, business revenue, royalties, tips, scholarships/grants, gifts, savings, banking, loans, interest, taxes, rent, utilities, food, transport, healthcare, education, equipment, inventory, property, investments, depreciation, emergencies, inheritance and intergenerational transfers.

All values must be tunable content data. Unverified balance assumptions are marked provisional and playtested; they must not become hidden constants in engine code.

## 3. Ledger-first model

Every financial movement creates an immutable ledger entry with: transaction ID, player ID, source, destination/account, signed amount in cents, currency, category, in-game day, timestamp metadata, idempotency key, reference ID, and resulting state version. Balances are derived or reconciled from the ledger. A transaction must be atomic: either all linked changes occur or none do.

Never silently edit historical ledger entries. Corrections use compensating entries. Prevent duplicate rewards, duplicate charges, negative balances where not permitted, overflow, invalid currency, and client-forged values.

## 4. Income and work

Each job or gig defines gross pay, timing, duration, prerequisites, quality/reliability modifiers, tax/fee assumptions if applicable, and risk. Do not guarantee income where the activity is explicitly uncertain; clearly label expected ranges. Free survival actions must remain available when the player has no cash.

Employment outcomes are based on repeated performance patterns, role expectations and warnings, not one isolated bad roll. Business revenue is not profit: subtract cost of goods, wages, rent, maintenance, tax/fees and debt service before calculating net cash flow.

## 5. Expenses and obligations

Recurring obligations include rent, utilities, food, transport, subscriptions only if explicitly in-game, debt repayment and care expenses. Show due dates and upcoming commitments. Give warnings and options before default consequences. Avoid surprise compounding debt or hidden fees. A player with no money must have a credible recovery route (free work, assistance, negotiation, lower-cost housing, selling non-essential assets or temporary support).

## 6. Loans, interest and investments

Loans require clear principal, rate, compounding convention, payment schedule, total repayment illustration, late consequences and early repayment rules. Investments expose risk in plain language; no guaranteed returns. Do not present gambling as investing. Speculative hustles must be optional, low-stakes and consequence-aware. No loot boxes, paid currency or pay-to-win mechanics.

## 7. Investing as a playable life system

Investing is an optional long-term wealth-building lane, not a required route to become Alpha and not a shortcut that guarantees wealth. The player can earn, save, build a business, acquire assets and invest in a portfolio; these routes should be viable in different combinations.

### 6.1 Simulated investment products

The initial fictional market may include: diversified index funds, individual company shares, government/corporate bonds, interest-bearing savings products, property funds or direct property, and investment in a player/NPC business. Each product definition must disclose its asset type, risk band, liquidity, fees, minimum contribution, time horizon, diversification and possible loss. Keep products fictional; do not connect to real brokerage accounts or real-money trading.

### 6.2 Player investment journey

1. The player earns money through work, gigs, creative royalties, business, contracts, rewards or asset sales.
2. The money hub separates available cash, savings, upcoming bills/debt, business cash and invested value.
3. The player can set a savings goal and optionally move surplus cash into an investment account.
4. Before confirming, show amount, fees, risk band, liquidity, time horizon and a plain-language loss scenario.
5. Portfolio values change through deterministic, seeded market events on defined in-game settlement boundaries; never use wall-clock ticks to move the player's personal financial calendar.
6. The portfolio screen explains contributions, withdrawals, fees, realised gains/losses and unrealised value changes.
7. The player can hold, add, diversify or sell, with settlement delay/fees disclosed before confirmation.

### 6.3 Risk and player protection

- No guaranteed returns, hidden leverage, forced investing, real-money purchase, loot-box stock picks or pressure timers.
- Do not describe gambling or high-volatility speculation as investing. Keep gambling-like content separate, optional and age/content-level appropriate.
- Show that an investment can lose value, including the possibility of losing a substantial portion or all of the amount in high-risk fictional assets.
- Do not encourage investing money needed for rent, food, healthcare, debt minimums or near-term obligations. Show a cash-reserve warning, but let the player make an informed in-game choice where allowed by game rules.
- Diversification can reduce concentration risk but cannot eliminate market risk. Avoid presenting any portfolio as risk-free.
- Teach with an optional Learn Before You Invest flow: risk vs return, diversification, liquidity, fees, time horizon, compounding and volatility. Learning is not mandatory to continue the main game.
- Include a low-pressure paper/practice portfolio using clearly labelled simulated funds before the player commits earned in-game cash.
- Market movement is fictional game simulation, not financial advice or a representation of real securities.

### 6.4 Investment accounting

Investment contributions transfer funds from cash to an investment account; they are not expenses. Purchases create positions and cash debits atomically. Market valuation changes update unrealised value but do not create cash income. Sale proceeds, realised gain/loss, fees and taxes (if used) are recorded separately. Prevent duplicate settlement with idempotency keys. Use integer cents for cash and fixed-precision/decimal-safe quantities for units and prices; never use binary floating point for authoritative money.

### 6.5 Illustrative UI values

Any values shown in mockups (wallet balance, weekly income, portfolio value, percentage return or example product prices) are placeholder art-direction data only. They are not approved economic balance values. Actual values must be tuned through simulation and documented as content data.

## 7. Business and assets

Business ledgers separate revenue, operating costs, payroll, inventory, taxes/fees and owner withdrawals. Inventory purchases and sales update stock and money atomically. Assets have condition, maintenance, depreciation and resale value. Property has purchase/lease terms, upkeep and occupancy rules. A business can fail only through transparent, cumulative conditions and must offer learning and restart paths.

## 9. Database trust boundary

The browser may preview a purchase or reward, but Supabase RPC/database transaction validates current balance, ownership, price, eligibility, state version and idempotency. The client must never submit an authoritative resulting balance. Use RLS, restrictive grants, unique constraints and audit records.

## 10. Economy balancing

Balance by life stage, region pack if later introduced, career archetype, hours available and baseline living costs. Track median cash runway, income volatility, debt burden, time-to-first-income and recovery from a zero-cash state. Avoid runaway compounding, exploit loops, inflation spikes and mandatory grind.

## 11. Tests

Test integer-cent arithmetic, rounding, ledger reconciliation, atomic rollback, duplicate idempotency, insufficient funds, debt schedules, interest caps, refunds/compensating entries, business gross-to-net calculations, inventory stock consistency, offline settlement idempotency and recovery at zero cash. Also test investment contributions/withdrawals, position units, market valuation, realised vs unrealised gains, fees, loss scenarios, cash-reserve warnings, market-event determinism, settlement idempotency and no negative cash through forged client payloads.


## 11. Long-term wealth progression: no sub-$1,000 ceiling

ZTA must support meaningful financial growth over a long playthrough. A starting balance below $1,000 is an early-life constraint, not a permanent game ceiling. Players may progress from limited cash to substantial savings, valuable businesses, property, diversified portfolios and high net worth when their choices, skills, time, risk and opportunities support it.

### 11.1 Show the whole financial picture

Do not represent wealth using the wallet balance alone. The player-facing money view should distinguish:
- **Cash on hand:** immediately spendable physical cash.
- **Bank balance / liquid savings:** accessible deposits.
- **Income and expenses:** weekly/monthly flow, with gross and net clearly distinguished.
- **Assets:** business equity, property equity, vehicles, equipment, royalties/IP value and investment holdings.
- **Liabilities:** loans, credit balances, taxes due and other obligations.
- **Net worth:** assets minus liabilities, with valuation date and a plain-language explanation.

A player may have $420 in a wallet and still own valuable assets; conversely, a high cash balance does not imply positive net worth if liabilities are larger. The HUD should show only the most relevant current figure and allow the full breakdown to be opened.

### 11.2 Multiple paths to substantial wealth

The economy must support gradual, believable growth through combinations of:
- Better-paid employment, promotions, specialist work and leadership roles.
- Freelance contracts, repeat clients, retainers and larger projects.
- Creative releases, licensing, royalties, touring and audience growth.
- Businesses that can scale through demand, staffing, operations and reinvestment.
- Ownership of productive assets, property and equipment.
- Savings and interest where the selected fictional financial products support it.
- Simulated investments with variable returns and risk of loss.
- Partnerships, inheritance and long-term intergenerational transfers where relevant.

No single path should be mandatory. A player can build a fulfilling life without becoming wealthy, and wealth should not automatically solve health, relationship or purpose-related challenges.

### 11.3 Wealth progression and economic scaling

There is no hard-coded $999 or $1,000 cap. The simulation must be capable of representing balances and net worth across cents, thousands, millions and beyond without overflow or loss of precision. Use integer cents or an explicitly documented safe large-integer representation for all authoritative values; never use floating-point currency. Display compact values only in summary contexts (for example `$12.4K` or `$1.2M`) and show exact two-decimal values in transaction and account detail views.

Illustrative progression milestones may include first $1,000 saved, $10,000 net worth, $100,000 net worth and $1,000,000 net worth, but these are optional achievements, not mandatory tiers or guaranteed outcomes. Tune all thresholds, salaries, costs, asset values, yields and business returns through content data and playtesting. Do not inflate rewards arbitrarily just to make numbers large.

As player income grows, the world economy must offer proportionate decisions and responsibilities: higher operating costs, staffing, taxes/fees, maintenance, insurance where applicable, debt service, larger opportunities, liquidity needs and downside risk. Inflation or price changes, if introduced, must be transparent, bounded and consistently applied rather than used as a hidden difficulty lever.

### 11.4 Investing is a learning and risk system

Investing is optional and simulated entirely in-game. Offer understandable fictional choices such as diversified funds, individual company shares, bonds/fixed-income products and business/property investment. Each option must disclose risk band, time horizon, liquidity, fees and possible loss before confirmation. Returns vary by deterministic seeded market events or authored market conditions; past performance must not guarantee future outcomes. No real-money deposits, withdrawals, brokerage connection or paid advantage.

Teach concepts through optional explainers and consequences, not financial-advice claims. Players can choose not to invest. Avoid gambling-like rapid trading loops, loot-box mechanics, opaque odds or guaranteed-profit messaging.

### 11.5 Financial UX and progression feedback

The Money hub should help players answer: "What do I own?", "Where does my money come from?", "What do I owe?", "What can I afford?" and "What are my options next?" Show a readable cash-flow summary, upcoming bills, savings goals, business performance and portfolio exposure. Explain why net worth changed after major events. Large transactions require confirmation and a clear undo/compensation policy where feasible.

**Acceptance criteria:** automated economy tests cover values above $1,000,000, large integer arithmetic, overflow boundaries, asset/liability reconciliation, investment losses, fees, business cash flow and idempotent transactions. The UI must never truncate a large balance into an incorrect value.
