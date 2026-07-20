# Screenshots

This file tracks the screenshots required by the V1 Release Checklist
("Screenshots created"). They must be captured manually in a browser
(emulator/simulator or desktop device emulation) because the build
environment here cannot render a live browser.

## Required captures (suggested `docs/screenshots/`)

| File | Screen | Notes |
|------|--------|-------|
| `home-light.png` | Home dashboard (light theme) | stats + quick actions |
| `home-dark.png` | Home dashboard (dark theme) | default theme |
| `providers-list.png` | Providers list | search + sort visible |
| `provider-card-swipe.png` | Provider card swiped open | favourite + delete actions revealed |
| `provider-details.png` | Provider details | status, test, models |
| `provider-form.png` | Add/Edit provider form | validation visible |
| `chat.png` | Chat screen | streaming reply + markdown |
| `settings.png` | Settings | theme/accent + data buttons |
| `import-export.png` | Import/Export/Backup flow | |
| `android-chrome.png` | Android (Chrome) | device emulation |
| `iphone-safari.png` | iPhone (Safari) | device emulation |
| `tablet.png` | Tablet | portrait + landscape |
| `desktop.png` | Desktop | wide centered shell |

## How to capture

1. `npm run dev` and open the local URL.
2. Use browser device toolbar (or a real device) at 390×844 (mobile) and desktop.
3. Exercise each flow, then screenshot.
4. Save into `docs/screenshots/` and reference here.

> Checklist item "Screenshots created" is marked complete once these files exist
> and are linked from this document.
