# Card changelog

## Unreleased

## 2.1.13 - 2026-12-16

- Wrap long messages such as "Cleaning the Machine" correctly when the dashboard becomes visible after a hidden update.

## 2.1.12 — 2026-11-13

- Hold-to-brew reuses confirmed settings for the current standard drink, including one-shot edits.

- Add `sections.machine` with expanded (default), collapsed and hidden modes.
  Collapsed keeps the machine heading, readiness and messages; hidden removes
  the whole machine/status area. Drink controls and brewing safeguards remain
  independent. Pause machine effects and defer SVG text layout while collapsed.
- Fix custom recipes whose overrides equal the saved machine recipe: compare
  values numerically (Home Assistant reports numbers as `100.0`), so matching
  overrides are skipped instead of rewritten, and re-read the value before
  reporting "Setting change unconfirmed". Previously such a recipe sent a
  no-op write that never produced a state change, and hold-to-brew cancelled.

## 2.1.11 — faster dashboards and configurable hold-to-brew

- Default hold-to-brew to 1 second, with configurable `hold_to_brew_seconds`
  shared by the timer and visual feedback. Move the progress bar to the top of
  standard and custom drink tiles so it remains visible above a finger.

- Reduce dashboard load by watching known entities directly, caching counter
  discovery, SVG text layout and capability validation, and avoiding unchanged DOM writes.
- Defer hidden/collapsed panel rendering until opened; keep command safety checks
  and confirmations synchronous. Progress updates no longer refresh recipe panels.
- Pause decorative machine animations off-screen or in background tabs; add
  `animations: false` for slower displays without changing hold-to-brew feedback.

## 2.1.10 — profile-aware custom recipes

- Validate all custom recipes when the complete capability catalogue for the
  detected profile arrives, without selecting drinks or changing machine settings.
- Explain incompatible milk/foam fields, allowed choices, ranges and steps;
  retain requested values separately from machine settings when preparation fails.
- Flag invalid recipe tiles and reject their selection/hold before device commands.
- Keep live validation before brewing and validation-on-selection for older
  firmware, incomplete catalogues and unsupported capability schemas.
- Document EF533 and EF1092 milk-setting differences and the capability transport.

## 2.1.9 — machine graphic and readable display

- Move original lowercase script lettering above the machine display.
- Use the full display for friendly status text, wrapping with native SVG tspans
  for consistent positioning in desktop browsers and mobile WebViews.
- Increase short status text from 10 to 14 SVG units; reduce size only as needed
  for longer messages. Keep full status in the accessible label.
- Remove the caption below Cool Control while retaining its fault indicators
  and real milk level and temperature.

## 2.1.8 — configurable sections

- Make My Recipes, Choose a Drink and Brew Settings collapsible.
- Add independent expanded, collapsed and hidden YAML modes for all six sections.
- Separate More drinks from Choose a Drink so each can be controlled independently.
- Preserve user disclosure choices through live entity updates.
- Keep existing default visibility, with drink sections expanded and More drinks,
  Maintenance and Diagnostics collapsed.

## 2.1.7 — milk cooler override

- Add a conditional native Cool Control Override switch below the readings.
- Show the control during milk alerts and keep it visible while override is on,
  even after the fault clears.
- Use confirmed switch state to bypass milk-specific card blocking while retaining
  real milk readings, cooler warnings and other readiness checks.
- Disable the control while unavailable, disconnected, operating or awaiting
  confirmation. Older components without the switch remain supported.

## 2.1.6 — milk cooler alerts

- Disable milk and foam drink tiles, custom recipes and Brew when Jura reports
  no milk, a milk sensor error or no signal. Coffee and hot water remain available.
- Recheck milk alerts before selection and hold-to-brew requests.
- Highlight the cooler in amber for empty/no signal and red for a fault, with
  a warning badge and a short status label. Clear the highlight on recovery.
- Retain measured milk percentage, temperature and level graphic during alerts.
- Preserve the stage-progress fallback introduced in 2.1.5.

## 2.1.5 — dirthvader stage progress support

- Map optional Jura Stage Progress, including explicit entity overrides.
- Prefer valid overall progress; otherwise show stage percentage labelled with
  the current phase, including progressbar accessibility text.
- Preserve zero; hide missing/invalid percentages and avoid retaining stage
  percentages on disconnect, timeout, idle or finish.
- Stage 100% does not finish the drink or clear the Brew lock.
- Older firmware without the stage-progress entity remains supported.


## 2.1.4

- Hide the percentage and progress bar when no native progress is supplied;
  heating and rinse stages no longer show an error-like unavailable message.
- Show known operation context instead of unmapped hexadecimal TV stage codes.
  Raw stage text/code remains in Diagnostics; no unverified substage is inferred.


## 2.1.3

- Recognise plain and alternate stale-alert labels during brewing.
- Suppress expected stale notices through the finishing handoff while awaiting
  fresh TF status. Physical alerts remain visible; unresolved stale status
  outside active/finishing operations still shows its warning.


## 2.1.2

- Optional `hold_to_brew: true`: a 1.5-second hold fills a bar, prepares the
  saved recipe, applies custom overrides and requests one brew after confirmation.
- Short taps still select; early release, leaving the tile, scroll, blur and
  touch cancellation cancel an unfinished hold. Default is off.
- Readiness, failed-load and duplicate-command checks remain enforced. The owner
  confirmed the hold flow on the reference E8.
- Reset tile rendering cache when configuration changes.

## 2.1.1

- Tray reading shows Full with an amber icon when emptying is requested. Missing
  takes priority; stale readings do not claim fullness.

## 2.1.0

- Optional YAML recipes appear in My Recipes above standard drinks.
- Custom name, exact base drink and partial overrides using component API names.
- Always reload the saved base, including between recipes sharing a base.
- Validate all overrides before writing, then await each setting confirmation.
- Custom name on the selected recipe and Brew button; manual adjustment allowed.
- Failed loads, unsupported values and unconfirmed writes keep Brew disabled.

## 2.0.9

- Suppress the expected TF stale-status banner during active TV-reported
  operations. Physical machine alerts remain visible; stale warnings resume
  after the active operation ends. Readiness and Brew gates are unchanged.

## 2.0.8 — first public card package

Includes the live-tested development series 2.0.0–2.0.8:

- Native Jura entity mapping, graphical drink selection and explicit Brew.
- Machine-saved recipes, supported per-drink controls and one-shot adjustments.
- Observed product, stage quantities and independent overall progress.
- Grinding, coffee, milk, foam, heating, rinse and completion visuals.
- Optional independent Cool Control milk level and temperature.
- Friendly machine alerts and drink-stage messages; raw values in Diagnostics.
- Fresh Ready status clears retained operation panels. Offline hides alerts.
- Fresh switch-off status clears retained coffee-rinse visuals when its rinse
  flag is no longer set; fresh active rinse remains visible.
- Milk highlight travels from cooler to machine; heating glow excludes cooler.
- Grounds container uses the hockey-puck icon.
- HACS packaging, build verification, examples and installation documentation.

The initial public package retains the development version number. It does not
change the firmware version or introduce new drink commands.
