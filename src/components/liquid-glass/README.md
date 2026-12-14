# Liquid Glass (vendored)

WebGL2 glass effects from [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass),
MIT licensed (see `LICENSE` in this folder). Copied from the WARD app, which took them at upstream
commit `ce60ac1563d41a28db965233eeb793e6608b7774` (2026-12-12).

Only the files this site uses are here:

| File | Why |
| --- | --- |
| `engine.ts`, `dom-snapshot.ts`, `glass-layer.tsx` | Shared engine: one WebGL2 context, page snapshot, glass styles |
| `glass-lens.tsx` | Sliding lens for the mobile bottom menu (`karma/MobileNav.tsx`) |

## Local patches

Search for `WARD patch:` (kept as in WARD):

1. `glass-lens.tsx`: options may also be marked `data-glass-option`, so the menu's links keep
   `aria-current="page"` and do not have to pretend to be tabs.
2. `dom-snapshot.ts`: two regexes use `[\s\S]` instead of the `s` flag, because the project
   type-checks against ES2017.

## Fallbacks

`src/lib/ui/glass-prefs.ts` turns the lens off without WebGL2 and when the device asks for
reduced motion, reduced transparency or more contrast. The menu then uses its plain CSS pill.
