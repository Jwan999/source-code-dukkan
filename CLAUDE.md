# Project rules

## Commands
- All tests: npm test. One folder: npx vitest run src/delivery
- Before you say you are done: npm test && npx eslint . && npx tsc --noEmit

## Decisions
- Money is whole IQD. Prices are rounded to 250 IQD for display.
- Couriers do not deliver on Fridays. Iraq is UTC+3, but the date code counts UTC days: do not change that without asking.

## Limits
- New tests go at the bottom of a test file, under YOUR TESTS. Do not edit or delete existing tests without asking.
- Never edit the week*/ folders: they are course material, not code.
- Ask before adding a dependency.
