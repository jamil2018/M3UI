# Material React component review · 13 December 2026

All 43 public components received a source and browser review. The registry installation fixture is outside the public catalog. The links below use the local Storybook on port 6006.

Try the [selection controls together](http://127.0.0.1:6006/?path=/story/foundations-selection-review--notifications) or [open the dialogs, sheets and pickers](http://127.0.0.1:6006/?path=/story/foundations-usability-review--controls). Use the Storybook toolbar to change theme, reading direction and motion preference.

## Changes by component

| Story | What changed |
| --- | --- |
| [Button](http://127.0.0.1:6006/?path=/story/actions-button--variants) | Full-width buttons now fill the focus and ripple wrappers. Icons follow the button size. |
| [Icon Button](http://127.0.0.1:6006/?path=/story/actions-icon-button--variants) | Corrected outlined toggle colors, shape and icon sizing. |
| [Button Group](http://127.0.0.1:6006/?path=/story/actions-button-group--default) | Honored explicit group sizes and improved disabled-state contrast. |
| [Split Button](http://127.0.0.1:6006/?path=/story/actions-split-button--default) | Removed browser button chrome and synchronized the menu with its popup lifecycle. |
| [FAB](http://127.0.0.1:6006/?path=/story/actions-fab--sizes) | Sized glyphs to their slots, restored shadows and adjusted extended-label motion. |
| [FAB Menu](http://127.0.0.1:6006/?path=/story/actions-fab-menu--default) | Animated the trigger and exit, and skipped stagger for reduced motion. |
| [Card](http://127.0.0.1:6006/?path=/story/containment-card--variants) | Reserved dragged elevation for an active drag and kept shadows visible. |
| [List](http://127.0.0.1:6006/?path=/story/containment-list--default) | Made the row clickable across its width and allowed narrow content to wrap. |
| [Divider](http://127.0.0.1:6006/?path=/story/containment-divider--default) | Distinguished the leading inset from the two-sided middle inset. |
| [Badge](http://127.0.0.1:6006/?path=/story/communication-badge--default) | Kept 99+ in reading order in RTL and preserved pointer access to the underlying control. |
| [Tooltip](http://127.0.0.1:6006/?path=/story/communication-tooltip--default) | Bounded rich content and allowed long strings to wrap. |
| [Checkbox](http://127.0.0.1:6006/?path=/story/selection-checkbox--basic) | Stabilized the box dimensions, eased color changes and cleared cancelled presses. |
| [Radio](http://127.0.0.1:6006/?path=/story/selection-radio--group) | Separated dot movement from opacity timing and stabilized the outline dimensions. |
| [Switch](http://127.0.0.1:6006/?path=/story/selection-switch--states) | Anchored the thumb center during press, mirrored travel in RTL and attached keyboard focus to the track. |
| [Chip](http://127.0.0.1:6006/?path=/story/selection-chip--default) | Removed the filter button's native border. The surface inherits the animated shape and the checkmark has its own space. |
| [Segmented Button](http://127.0.0.1:6006/?path=/story/actions-segmented-button--default) | Kept dividers stationary while the label moves to make room for the check. Moved the focus ring inside the clipped group. |
| [Text Field](http://127.0.0.1:6006/?path=/story/inputs-text-field--variants) | Allowed narrow fields to shrink and kept affixes clear of the floating label. |
| [Date Input](http://127.0.0.1:6006/?path=/story/pickers-date-input--default) | Matched the hint to locale ordering and accepted local decimal digits. Added round-trip checks for five locales. |
| [Autocomplete](http://127.0.0.1:6006/?path=/story/inputs-autocomplete--default) | Removed the empty strip above matches while preserving the live region. |
| [Select](http://127.0.0.1:6006/?path=/story/selection-select--basic) | Matched the popup to the field width and aligned the selected value. |
| [Search](http://127.0.0.1:6006/?path=/story/inputs-search--default) | Added visible input focus, mirrored arrows and kept the search header from shrinking. |
| [Date Picker](http://127.0.0.1:6006/?path=/story/pickers-date-picker--variants) | Constrained the docked calendar on short screens and aligned RTL motion and arrow keys with the grid. |
| [Time Picker](http://127.0.0.1:6006/?path=/story/pickers-time-picker--default) | Kept hours and minutes in reading order in RTL and fixed repeated period selection. |
| [Slider](http://127.0.0.1:6006/?path=/story/selection-slider--singleandrange) | Rotated vertical handles, mirrored RTL markers and restored the handle after cancelled presses. |
| [Menu](http://127.0.0.1:6006/?path=/story/containment-menu--basic) | Constrained popup bounds, improved disabled states and mirrored shortcuts. Staggered rows now hold their opacity before and after motion without relying on dialog CSS. |
| [Progress](http://127.0.0.1:6006/?path=/story/feedback-progress--default) | Mirrored indeterminate motion and stopped wave updates at rest and under reduced motion. |
| [Loading Indicator](http://127.0.0.1:6006/?path=/story/feedback-loading-indicator--default) | Applied the shared motion preference to both rotation and morphing. |
| [Meter](http://127.0.0.1:6006/?path=/story/feedback-meter--default) | Restored the gap between caption and track. |
| [Snackbar](http://127.0.0.1:6006/?path=/story/communication-snackbar--withaction) | Enlarged the dismiss control, kept visible actions accessible before hover, and accommodated long text and safe areas. |
| [Dialog](http://127.0.0.1:6006/?path=/story/containment-dialog--variants) | Removed browser paragraph margins, balanced icon and heading spacing, and enlarged the full-screen close control. |
| [Bottom Sheet](http://127.0.0.1:6006/?path=/story/containment-bottom-sheet--default) | Restored both top corners, applied drag and snap offsets, and accounted for the bottom safe area. |
| [Side Sheet](http://127.0.0.1:6006/?path=/story/containment-side-sheet--default) | Rounded only the free edge, associated the heading with the dialog, and improved contrast and close-target size. |
| [Navigation Bar](http://127.0.0.1:6006/?path=/story/navigation-navigation-bar--destinations) | Restored indicator height and kept selection movement inside the available space. |
| [Navigation Drawer](http://127.0.0.1:6006/?path=/story/navigation-navigation-drawer--default) | Expanded destination targets to the full row, corrected logical corners and retained the modal for its exit. |
| [Navigation Rail](http://127.0.0.1:6006/?path=/story/navigation-navigation-rail--default) | Restored destination counts and shared the modal transition with the drawer. |
| [Adaptive Navigation](http://127.0.0.1:6006/?path=/story/navigation-adaptive-navigation--navigationbarmode) | Removed the initial fade and respected reduced motion on layout changes. |
| [Tabs](http://127.0.0.1:6006/?path=/story/containment-tabs--primarytabs) | Kept keyboard focus visible inside the scroller and allowed room for icons above labels. |
| [Top App Bar](http://127.0.0.1:6006/?path=/story/navigation-top-app-bar--default) | Truncated long subtitles and mirrored the back arrow. |
| [Bottom App Bar](http://127.0.0.1:6006/?path=/story/navigation-bottom-app-bar--default) | Moved the bar and floating action together and revealed the bar on keyboard focus. |
| [Toolbar](http://127.0.0.1:6006/?path=/story/actions-toolbar--default) | Accumulated small scroll deltas and revealed hidden controls on focus. |
| [Scaffold](http://127.0.0.1:6006/?path=/story/layout-scaffold--default) | Removed duplicate header space, adjusted floating-action placement and released insets when bars unmount. |
| [Pane Scaffold](http://127.0.0.1:6006/?path=/story/layout-pane-scaffold--default) | Used a single pane below the expanded breakpoint, prevented a temporary split during back navigation and mirrored the back arrow. |
| [Carousel](http://127.0.0.1:6006/?path=/story/containment-carousel--default) | Moved by the measured slide stride and updated arrow direction and disabled states at each endpoint. |

## Hands-on Storybook review

I used the in-app browser to press and hold buttons, toggle selections, drag the volume slider and bottom sheet, and navigate nested overlays with Escape. I corrected an invalid date, changed the time using both the dial and text entry, and reopened the pickers to verify the saved values. I also checked reduced motion and restored the system setting.

The interaction pass exposed issues that static previews missed. I repeated these steps after fixing them.

| Story | Action | Verified result |
| --- | --- | --- |
| SearchView | Arrow down to Result 12 and press Enter | The field shows “Result 12” and the selection callback still receives the ID. |
| Snackbar | Save and click Undo | The saved message closes and “Changes undone” appears. |
| Toolbar | Toggle Italic and move the pointer away | The selected style persists. |
| Notifications | Choose Weekly, switch to As they happen, then switch back | Digest controls disable and restore the previous frequency. |
| Navigation and layout | Open Inbox, return, and try the app bar and draft controls | The examples change views and provide a way back. |

Storybook actions use local demo state. I followed the initial review with a separate visit to each component in Chromium, using Playwright to drive the running Storybook. I used Compositions for the interactive card and list and Progress geometry for adjustable values. Divider and Loading Indicator have no direct controls, so I changed the viewport or motion preference and compared frames.

## Individual Storybook sessions

| No. | Story | Interaction and finding |
| --- | --- | --- |
| 1 | [Button](http://127.0.0.1:6006/?path=/story/actions-button--variants) | Held the tonal button and released it. The corners round out as the ripple fades. |
| 2 | [Icon Button](http://127.0.0.1:6006/?path=/story/actions-icon-button--variants) | Pressed the outlined heart. The filled selection remains visible after release. |
| 3 | [Button Group](http://127.0.0.1:6006/?path=/story/actions-button-group--default) | Pressed Share and checked the link-ready status below the group. |
| 4 | [Split Button](http://127.0.0.1:6006/?path=/story/actions-split-button--default) | Opened the arrow menu, checked Schedule and closed it with Escape. |
| 5 | [FAB](http://127.0.0.1:6006/?path=/story/actions-fab--sizes) | Held Compose and compared its elevation and icon alignment with all three Add sizes. |
| 6 | [FAB Menu](http://127.0.0.1:6006/?path=/story/actions-fab-menu--default) | Opened Create, watched Task appear and dismissed the menu with Escape. |
| 7 | [Card](http://127.0.0.1:6006/?path=/story/foundations-usability-review--compositions) | Activated the secondary button and card separately. Added a wrapping gap between them. |
| 8 | [List](http://127.0.0.1:6006/?path=/story/foundations-usability-review--compositions) | Activated Item details and then the row. Each action produced its own status. The default list now has a 2 px gap on each side of its divider. |
| 9 | [Divider](http://127.0.0.1:6006/?path=/story/containment-divider--default) | Resized the canvas from 760 to 300 px. Both separators kept their trailing alignment and only the inset line moved inward. |
| 10 | [Badge](http://127.0.0.1:6006/?path=/story/communication-badge--default) | Clicked Inbox through its badge and saw the count clear. |
| 11 | [Tooltip](http://127.0.0.1:6006/?path=/story/communication-tooltip--default) | Hovered Help and Rich in sequence. Checked the plain hint and the two-line rich popup. |
| 12 | [Checkbox](http://127.0.0.1:6006/?path=/story/selection-checkbox--basic) | Pressed Option A and checked that the mixed-state indicator stayed distinct. |
| 13 | [Radio](http://127.0.0.1:6006/?path=/story/selection-radio--group) | Selected Pro and checked that Free cleared while the ring held its size. |
| 14 | [Switch](http://127.0.0.1:6006/?path=/story/selection-switch--states) | Held the Dark mode switch, released and checked the thumb at the off position. |
| 15 | [Chip](http://127.0.0.1:6006/?path=/story/selection-chip--default) | Toggled Photos and checked the filter shape. Increased the gap between chips to 8 px. |
| 16 | [Segmented Button](http://127.0.0.1:6006/?path=/story/actions-segmented-button--default) | Switched Day to Week and watched the label and checkmark settle inside the segment. |
| 17 | [Text Field](http://127.0.0.1:6006/?path=/story/inputs-text-field--variants) | Typed Review in Filled and tabbed to Outlined. Both labels cleared their text. |
| 18 | [Date Input](http://127.0.0.1:6006/?path=/story/pickers-date-input--default) | Entered February 31, blurred the field, then corrected it to February 28. The error cleared. |
| 19 | [Autocomplete](http://127.0.0.1:6006/?path=/story/inputs-autocomplete--default) | Typed vu and selected Vue with Arrow Down and Enter. |
| 20 | [Select](http://127.0.0.1:6006/?path=/story/selection-select--basic) | Selected Vue with the keyboard. Moved the native focus outline clear of the floating label. |
| 21 | [Search](http://127.0.0.1:6006/?path=/story/inputs-search--default) | Submitted winter and checked the search status. |
| 22 | [Date Picker](http://127.0.0.1:6006/?path=/story/pickers-date-picker--variants) | Opened the modal, advanced a month, picked a day, moved right, selected January 12 and confirmed. |
| 23 | [Time Picker](http://127.0.0.1:6006/?path=/story/pickers-time-picker--default) | Selected PM and used the hour and minute dials to confirm 3:30 PM. |
| 24 | [Slider](http://127.0.0.1:6006/?path=/story/selection-slider--singleandrange) | Dragged Volume from 50 to 82 and the lower range thumb from 25 to 39. The upper value stayed at 75. |
| 25 | [Menu](http://127.0.0.1:6006/?path=/story/containment-menu--basic) | Opened the menu, highlighted Edit with the keyboard and pressed Enter. Expanded feedback to cover the whole row. |
| 26 | [Progress](http://127.0.0.1:6006/?path=/story/foundations-progress-geometry--geometry) | Changed the value to 0 and then 10 percent, and narrowed the track to 80 px in Progress geometry. |
| 27 | [Loading Indicator](http://127.0.0.1:6006/?path=/story/feedback-loading-indicator--default) | Compared successive shape frames, enabled reduced motion, verified a stable shape and restored normal motion. |
| 28 | [Meter](http://127.0.0.1:6006/?path=/story/foundations-progress-geometry--geometry) | Moved the value to 100 and back to 90 percent and shortened the track in Progress geometry. |
| 29 | [Snackbar](http://127.0.0.1:6006/?path=/story/communication-snackbar--withaction) | Clicked Show snackbar, then Undo. Replaced the oversized heading style with inherited body text. |
| 30 | [Dialog](http://127.0.0.1:6006/?path=/story/containment-dialog--variants) | Opened Basic dialog and pressed Escape. Checked the scrim and content during entry and exit. |
| 31 | [Bottom Sheet](http://127.0.0.1:6006/?path=/story/containment-bottom-sheet--default) | Opened Share, dismissed it with Escape and repeated with a downward drag. Removed duplicate example padding. |
| 32 | [Side Sheet](http://127.0.0.1:6006/?path=/story/containment-side-sheet--default) | Opened Filters and pressed Escape. Aligned the body with the heading by removing extra example spacing. |
| 33 | [Navigation Bar](http://127.0.0.1:6006/?path=/story/navigation-navigation-bar--destinations) | Selected Search and checked the active indicator under the count. |
| 34 | [Navigation Drawer](http://127.0.0.1:6006/?path=/story/navigation-navigation-drawer--default) | Pressed Inbox and added Sent and Drafts to the example. Selected Drafts and checked that the indicator moved. |
| 35 | [Navigation Rail](http://127.0.0.1:6006/?path=/story/navigation-navigation-rail--default) | Selected Settings and checked the rail icon, indicator and label. |
| 36 | [Adaptive Navigation](http://127.0.0.1:6006/?path=/story/navigation-adaptive-navigation--navigationbarmode) | Selected Search and narrowed the viewport to 390 px. Search stayed active. |
| 37 | [Tabs](http://127.0.0.1:6006/?path=/story/containment-tabs--primarytabs) | Clicked Albums and used Arrow Right and Enter to open Stories. Checked focus and indicator separately. |
| 38 | [Top App Bar](http://127.0.0.1:6006/?path=/story/navigation-top-app-bar--default) | Opened Search from Photos, typed rec and chose Recent photos with the keyboard. |
| 39 | [Bottom App Bar](http://127.0.0.1:6006/?path=/story/navigation-bottom-app-bar--default) | Opened Menu, selected a destination and pressed Create. New draft created appeared above the bar. |
| 40 | [Toolbar](http://127.0.0.1:6006/?path=/story/actions-toolbar--default) | Toggled Italic with Bold active. Added hover and press feedback and eased the selection colors with reduced-motion support. |
| 41 | [Scaffold](http://127.0.0.1:6006/?path=/story/layout-scaffold--default) | Opened Compose, typed Meeting and closed the draft. Checked the settled field and FAB spacing. |
| 42 | [Pane Scaffold](http://127.0.0.1:6006/?path=/story/layout-pane-scaffold--default) | Opened Inbox and used Back to return to the list at medium width. |
| 43 | [Carousel](http://127.0.0.1:6006/?path=/story/containment-carousel--default) | Advanced to Two and returned to One. Checked the disabled arrows at both ends. |

## Verification

- The production build passed all 12 tasks. All 37 workspace checks passed, including 412 React tests and 79 automated accessibility tests. Lint reported warnings and no errors.
- The final browser runs passed 325 Chromium checks, 161 Firefox checks and 161 WebKit checks. Chromium included the documentation, screenshot comparisons and browser accessibility suite. All three engines covered the component matrix and interaction tests.
- The catalog matrix checks every public entry at 1000 px in light mode and 320 px in dark mode. Separate tests exercise keyboard use, reduced motion, intermediate animation frames, RTL and overlay positioning on representative components. The design review writes screenshots to Playwright's output directory to preserve historical captures.
- Reviewed and refreshed 30 macOS visual baselines. The follow-up comparison passed. Reviewed the [Linux screenshot run](https://github.com/jamil2018/M3UI/actions/runs/49097075532) for commit 4308efc and refreshed 29 of 63 baselines. The other 34 matched.
- Strict parity and bundle checks passed. The React entry measured 219.9 KB raw and 50.4 KB gzip.
- This review did not include physical touch devices, manual screen reader testing or human usability studies.

## Integration notes

Keep modal navigation mounted while changing its open prop so it can finish the exit animation. PaneScaffold now uses a single pane at compact and medium widths. Sheet consumers can provide a descriptive aria-label. The registry exports NavigationModal and useSelectionMotion to support the generated component sources.
