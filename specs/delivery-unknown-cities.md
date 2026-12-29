# Spec: Stop guessing delivery dates for cities we don't serve

## Goal
Checkout must only promise a delivery date for cities Dukkan actually serves. A city we don't serve (e.g. Hilla) gets no date and a clear message instead of the 2-day guess, and "Arbil" / "Hewler" are recognised as Erbil (1 day).

## Context
- File: `src/delivery/estimateDelivery.ts`. Tests: `src/delivery/estimateDelivery.test.ts`. Nothing else in `src/` imports these functions.
- `DELIVERY_DAYS` is the full list of cities we serve. `DEFAULT_DAYS = 2` is the guess that causes the bug: remove it.
- Keep `normaliseCity` (trim + lowercase) and the Friday rule exactly as they are.
- Add a separate alias list, e.g. `CITY_ALIASES = { arbil: "erbil", hewler: "erbil" }`, applied after `normaliseCity`. The number of days stays only in `DELIVERY_DAYS`.

## Behaviour
Order time in the examples: Monday 16 Nov 2026, 09:00 UTC.

| Input city | `deliveryDaysFor` | `estimateDelivery` | `deliveryMessage` |
|---|---|---|---|
| `"Erbil"` | 1 | 2026-11-17 | "Arrives on Tuesday 17 November" |
| `"Arbil"`, `"Hewler"`, `" HEWLER "` | 1 | 2026-11-17 | "Arrives on Tuesday 17 November" |
| `"Baghdad"` | 2 | 2026-11-18 | "Arrives on Wednesday 18 November" |
| `"Hilla"` | `null` | `null` | "We don't deliver to Hilla yet" |
| `"  Hilla  "` | `null` | `null` | "We don't deliver to Hilla yet" (the text the customer typed, trimmed) |
| `"Hawler"`, `"أربيل"` | `null` | `null` | "We don't deliver to Hawler yet" / "We don't deliver to أربيل yet" |
| `""`, `"   "` | `null` | `null` | "Please enter your city" |

Also: Basra ordered Thursday 19 Nov 2026, 09:00 UTC → "Arrives on Monday 23 November" (Friday still skipped).

Decisions:
- Only Bilal's spellings count (Arbil, Hewler). No other spellings, no Arabic or Kurdish script in this task.
- Return types become `number | null` and `Date | null`. Only `deliveryMessage` turns "no estimate" into text.
- Whether a customer with no estimate can still place the order is out of scope: nothing in `src/` calls these functions yet. Assumption to check with Bilal: checkout shows the message and does not block the order.
- The UTC vs UTC+3 Friday issue is out of scope (separate task). Public holidays are out of scope (Week 7, task A7-1).

## Limits
- Always: keep the three existing tests passing without editing them (one approved exception, see Acceptance criteria); add new tests under YOUR TESTS.
- Ask first: adding a city or a spelling to either list; changing function names or parameters; adding a dependency.
- Never: return a guessed number of days for an unknown city; change the UTC/Friday logic; add holidays; edit files outside `src/delivery/` (except this spec).

## Acceptance criteria
- [ ] Every row in the Behaviour table is a test, and passes.
- [ ] `DEFAULT_DAYS` no longer exists; an unknown city never gets a date.
- [ ] The three original tests pass. Only change allowed (decided during the build): `?.` on line 20 of "skips Friday", because `estimateDelivery` can now return `null` and test files are type-checked.
- [ ] Erbil's 1 day is written in one place only.

## Checks
`npm test && npx eslint . && npx tsc --noEmit` all pass, with no `it.todo` left in the delivery test file.
