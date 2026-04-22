# Candidate Solution README

Use this file to document your solution.

For full challenge instructions, see [ASSESSMENT.md](ASSESSMENT.md).

## Setup & Run

- Prerequisites: node v22.12.0
- Install: `npm install`
- Run: `npm run start`

## Architecture Decisions

- Monorepo managed with Nx: this package is `@emergency-room/source`.
- Standalone Angular components are used for the UI.
- Angular Material used for UI components and table (`MatTableModule`, `MatIconModule`, etc.).
- Material icons provided via the font ligature (`<link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">`) — alternatively SVGs can be registered with `MatIconRegistry`.
- A non-pure `WaitingPipe` (uses `inject()` for DI) returns a Date representing elapsed time so the built-in Angular `date` pipe can format durations. It updates every second via `NgZone` + `ChangeDetectorRef`.
  - Always formats as `mm:ss` using the `date` pipe with timezone `'UTC'`.

## Implemented Features (what we did)

- Waiting pipe (uses `inject`, runs an outside-Angular timer, marks for check each second)
  - Returns a `Date` representing elapsed milliseconds.
  - Template usage: `{{ el.arrivalAt | waiting | date:'mm:ss':'UTC' }}`
- Triage label lookup object
  - Component:
    ```ts
    readonly TRIAGE_LABELS: Record<number,string> = {
      1: 'Immediate',
      2: 'Very Urgent',
      3: 'Urgent',
      4: 'Standard',
      5: 'Non-urgent'
    };
    ```
  - Template:
    ```html
    {{ TRIAGE_LABELS[el.triageLevel] ?? '—' }}
    ```
- Angular Material setup
  - Added `MatTableModule`, `MatIconModule`, `MatButtonModule`, etc.
  - Included prebuilt theme and BrowserAnimationsModule.
  - Icon font added to `index.html`.
- Table column wiring
  - Ensured `displayedColumns` includes `"triage"` and template uses the lookup object.

## Trade-offs & Assumptions

- Using Angular `date` pipe to format a duration is a small hack: it treats the returned Date as an offset from epoch and requires `'UTC'` to avoid local timezone shifts.
- Always showing `mm:ss` assumes waits < 1 hour (per requirement).
- Non-pure pipe with an interval is acceptable here for live elapsed display; this increases change-detection calls but is limited by running the timer outside Angular and only marking for check.

## Known Limitations

- For durations >= 24 hours the `date` pipe will wrap days into hours; not handled.
- If waits exceed an hour and you later want hours displayed, the format must change to `HH:mm:ss`.
- The pipe holds a timer instance per pipe instance (per binding). For many table rows this may create many timers — consider a shared service/timer for large lists.

## Next Steps (More Time)

- Replace per-instance timers with a shared observable/timer service to reduce resource usage.
- Add hours support (switch format or a custom duration pipe).
- Add unit tests for the pipe and triage lookup usage.
- Improve accessibility and localization.

## AI Usage

- Where AI was used:
  - Assisted in designing the `WaitingPipe`, using `inject()` and `NgZone` pattern.
  - Helped produce template snippets and triage lookup recommendations.
- What was generated vs manually implemented:
  - Generated: code examples and README content.
  - Manually implemented: integrated the pipe and triage lookup into the app, added Material imports and icon font.
- What you validated yourself:
  - Verified `mm:ss` display in templates.
  - Confirmed triage labels render from the `TRIAGE_LABELS` record.
  - Confirmed Material modules and icon font load and render icons.

# Commits

## First

- Folder structure
- Form creation
- Angular material
- Routing

## Second

- Add `WaitingPipe` (inject-based, updates every second)
- Use Angular `date` pipe with `mm:ss` and `'UTC'` for elapsed display
- Add `TRIAGE_LABELS` record and use directly in table template
- Ensure Material modules and icon font are configured
- Documentation updates (this README)

## Third

- Persist patient queue to localStorage so state (including triage levels) survives reloads
- Add inline mat-select on each row to change triage level
- Update triage change handler to immediately re-sort the queue and persist the updated list to localStorage
