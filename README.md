# ChittyChat v0.3.65
Your voice. Your way. — JustJason Designs

Early AAC prototype. Open this folder in VS Code, right-click index.html and choose Open with Live Server. No build step or dependencies. For GitHub Pages, upload the contents of this folder to a repository, then Settings > Pages > Deploy from a branch > main > / (root). On iPhone open the published URL in Safari and use Share > Add to Home Screen. On Android use Chrome's Install app or Add to Home screen option if available.

Includes communication categories, spoken buttons, settings presets, themes, body-part word lists beside a reference outline, typing to speak, and an offline app shell. The body outline is a placeholder, not yet an anatomically labeled interactive diagram. Emoji are provisional symbols. Speech depends on browser and installed voices; offline speech is not guaranteed. Settings are local and may be lost when browser data is cleared. No analytics or backend. This prototype has not been tested with AAC users or on physical phones and should not be relied on as someone's sole communication method.

During development, if old files appear, unregister the service worker in browser developer tools or clear site data (this also removes settings). Increment the cache version in sw.js for releases. No license selected yet.

## v0.2.0 personalization preview
Settings includes nine themes, color and font controls, four built-in backgrounds and local photo uploads. Create custom pages under Settings and select them in the Home category dropdown. Custom page rows/columns are maximums; pagination adapts to available space. Photos are resized locally and stored with settings in localStorage; device storage quotas limit the number of photos. If saving fails, remove photos or pages. Browser data deletion removes local configurations. No cloud upload. Test on real devices before relying on this app for communication.

## v0.2.1
Minimal communication navigation: Next cycles through vocabulary batches, categories, body views and typing. Settings has Appearance, Speech, Pages and Info tabs. Custom pages have a separate draft editor with Save and Cancel.

## v0.2.2
Font selection uses accessible radio choices rendered in their respective fonts in Appearance and the custom page editor. Fonts unavailable on the device fall back to sans-serif.

## v0.2.4
The Body screen has its own arrow cycling through front and back vocabulary batches, wrapping to the beginning. Main Next leaves Body for typing immediately.

## v0.2.5
Selecting or reapplying a theme resets global custom colors, font and active background, and custom page color/font overrides. Uploaded background remains available. Vocabulary, photos, layout, text size and speech settings are preserved.

## v0.2.6
Theme color controls reflect actual active palette; new pages inherit colors; reapply provides confirmation. Versioned assets and immediate service worker activation reduce stale code.

## v0.2.9
Added 16 emotion faces (90 built-in icons total). Existing icon paths remain unchanged.

## v0.2.8
Updated Info tab developer credit and added the kindness.exe Project dedication.

### Built-in icons
Choose from 71 offline PNG icons in the button editor. Search or filter by category. Icons are rendered from Google Noto Color Emoji (SIL Open Font License 1.1; see assets/communication/LICENSE.txt).

## v0.3.0
Updated developer credit to JustJason with a GitHub profile link.

## v0.3.0
Backup and recovery in Settings → Pages; revision-aware local and IndexedDB saves; previous snapshots; persistent storage request; complete-release offline caching. Export backups regularly. Browser storage is not guaranteed permanent. Close all app tabs to activate updates.

## 0.3.0
Adds five button sizes, optional Back navigation, body highlights, nine themes, shape-trace protection, page ordering and grid-span button layout editing. Trace protection is an accidental-access deterrent, not authentication. Layouts adapt to screen size. Device testing required.

## v0.3.1
- Replaced four geometric tie-dye backgrounds with original textured fabric-style artwork, cached for offline use.

## v0.3.2
Five button size presets in Appearance, from Extra Small to Extra Large; each adjusts grid density and text size. Removed duplicate size selector.

## v0.3.3
Added Extra Extra Small (14 px text, denser grid). Existing preset values remain unchanged.

## v0.3.4
Move locked and custom buttons directly in the page editor using drag handles or arrows. Save applies the order; Cancel discards draft ordering.

## v0.3.5
Aligned the Show Back Button checkbox directly beside its clickable label in Appearance.

## v0.3.6
- Replaced the native theme dropdown with an expandable, full-width theme list that scrolls with Settings on mobile.

## v0.3.8
- Full-photo button labels use contrasting text outlines instead of solid background blocks.

### v0.3.8
- Compact grouped theme picker with four tie-dye previews.
- Bounded settings scrolling and thinner contrast-aware photo label outlines.

## v0.3.9
- Added Settings → Appearance → Photo button text style: Outlined text or Block background. The preference is saved with other settings and included in backups.

## v0.3.10
- Outlined photo button labels use extra-bold lettering by default, retaining the thin contrasting outline. Block-backed labels are unchanged.

## v0.3.11
- Move photo label style to prominent radio controls immediately below button size preset. Existing preferences preserved.

## v0.3.12
- Remove the background-clearing step after selecting a theme; reapply appearance immediately.
- Improve visibility of tie-dye textures and show selection confirmation.
- Refresh versioned offline assets.

## v0.3.13
- Rounded settings panels, tabs, controls, editor surfaces and protection dialog. Communication layout and saved preferences unchanged.

## v0.3.14
- Optional Settings Protector under Appearance; enabled by default. Reset protection remains mandatory.

## v0.3.15
- Added five saved photo outline thickness levels with previews. The controls appear only in outlined text mode. Existing configurations default to Thin.

## v0.3.19
- Added a saved custom photo outline color and automatic contrast option, visible only in outlined text mode.

### Global text outlines (0.3.19)
Outline color and thickness apply to all visible communication labels, including default, custom, added, and body-part buttons. Image-only buttons remain unchanged. Block mode retains the solid backing for full-photo labels.

### Individual page backgrounds (0.3.19)
Custom pages can inherit the global background or use a solid color, built-in pattern, tie-dye image, or uploaded photo. Edit the page in Settings → Pages and save. Backgrounds are stored with the page and included in exported backups.

### Unified communication label outlines (0.3.19)
All visible communication labels on default and custom boards, body boards and page previews share the selected outline color and thickness. Image-only buttons and navigation controls are unchanged.

## v0.3.21
- Preserve inherited tie-dye backgrounds for legacy page settings.
- Refresh deployment cache and prefer live navigation when online.

## v0.3.22
Refined neutral body illustration and tighter SVG framing without changing the communication board column.

### v0.3.23
- Rear-facing body illustration on Backside of the body pages, preserving existing highlight regions and layout.

### v0.3.25
Aligned front and rear body highlights with the current silhouette; clipped highlights to the body outline.

### v0.3.25
- Mobile settings close button stays above scrolling content and exits Settings in one tap, including from the page editor (unsaved editor changes are discarded).

### v0.3.26
- Separate Settings close action with explicit touch handling and duplicate click suppression for mobile Safari.

### v0.3.27
Separate native Settings close button from the opener; remove the Settings DOM before restoring the board and show a recovery message if rendering fails. Physical iPhone verification pending.

## v0.3.30 — Installation
Settings > Info > Install ChittyChat opens the native installation prompt where supported. On iOS Safari it displays manual Add to Home Screen instructions; websites cannot install automatically. Export a backup before moving from browser to standalone mode.

## v0.3.30 — App icon
Custom ChittyChat artwork for Apple home screens, Android, desktop and browser tabs. Existing installations may retain the previous icon. Export a backup before removing an installed app.


### v0.3.30
- Added root-level Apple touch icons and a query-free explicit icon link for iOS.

### v0.3.31 — Mobile navigation clearance
Mobile touch devices reserve the system bottom safe area plus 12px, keeping navigation above the home gesture bar without overlaying communication tiles. Desktop navigation is unchanged.

### v0.3.32 — iOS status bar background
- Enables translucent standalone iOS status bar and paints the theme behind it, retaining safe-area padding and bottom gesture clearance.

## v0.3.33
Paint the active background on the root canvas rather than a body pseudo-element; remove fixed purple browser theme tint. Preserve safe-area control spacing. Requires physical iOS verification.

## v0.3.34
Paint the theme on both the root and body for iOS status-area compositing. Native iOS status-bar blur may remain; device verification required.

## v0.3.36
Add 8px of top clearance on touch devices to keep controls away from the iOS status-bar transition. Bottom spacing and desktop layout are unchanged.

### v0.3.36
Individual custom button text, outline and thumbnail background colors, with inheritance reset controls. Outline colors follow the global outline display mode.

### v0.3.39
Disable double-tap zoom using touch-action: manipulation while retaining pinch zoom, Settings scrolling and drag controls.

## v0.3.39
Dedicated full-viewport background layer for browser and installed app, absolute built-in asset URLs, cover sizing, and preserved safe-area controls.

## v0.3.41
- Restore mobile top clearance and add a portrait iOS standalone fallback for zero safe-area insets. Keep the full-screen background and bottom navigation unchanged.

### 0.3.41
- Icon-based Settings navigation, dedicated accessibility, protection and backup sections.
- Page editor width and height controls for custom and protected default buttons.

## v0.3.42
Custom and default buttons share drag-to-resize handles in the page editor. Arrow keys also resize; Save applies the layout.

## v0.3.43
- Layout editor uses the selected Appearance preset and shared screen packing.

## v0.3.44
- Optional per-page button size locks for default and custom communication boards, including Body. Locked presets remain responsive to screen dimensions and individual resizing remains available. Unlock to follow Appearance again. Locks are included in saved settings and backups.

## v0.3.45
- Per-page button size preset selector for default communication grids and custom pages; selecting a preset locks it, and selecting global unlocks it.

## v0.3.46
- Equal-size Settings navigation tiles, including Pages & buttons.

## v0.3.47
- Improved touch resize targets, rendered-coordinate tracking and release handling. Interrupted gestures retain the last previewed size. Save the page to persist edits.

## v0.3.48
- Finger-aligned resize indicator and synchronous release cleanup. Grid sizes snap to valid cells.

## v0.3.49
- Use the shared page layout editor in the organization panel; retain the last displayed default-page resize on release. Organization changes save automatically; individual page edits use Save.

## v0.3.50
Free grid placement with visible empty slots and saved positions.

## v0.3.51
- Optional top Alert button in Accessibility with five offline synthesized sounds and preview. Disabled by default; local audio only.

## v0.3.52
- Raise the enabled Alert button by 4px on touch devices while retaining the safe-area inset and iOS portrait fallback.
- Add five longer, more distinctive offline alert patterns, for ten choices total. Device volume and silent-mode behavior still apply.

## v0.3.56 — About and beta disclaimer
Updated the Info tab with the current beta-testing description and intended-use disclaimer. The From the Developer tribute and credit remain unchanged.

### 0.3.56
Added A Little Joy with seven optional offline activity pages, previews, and independent sound and animation preferences.

## v0.3.56 — Interactive Joy activities
Expanded duck and kindness phrases, synthesized quack and pop sounds, floating bubbles, randomized confetti, draggable articulated cat, and freeform paint splatters. Sounds and motion respect existing preferences.

## 0.3.56
Bubble speed and movement, spoken surprises, touch-origin confetti, and articulated cat physics. Real duck recording pending; existing sound retained.

### v0.3.57
Expanded confetti and paint canvases, varied rounded paint splatters, and spoken Kindness Corner phrases. Recorded duck audio remains unavailable; existing sound retained.

### v0.3.58
Removed Silly Surprise from A Little Joy and optional page navigation. Previously enabled Silly Surprise pages are ignored; other activities and settings are preserved.

### v0.3.59
Removed Bubble Break speed selectors. Bubbles drift across the expanded playfield with varied velocities and gentle direction changes, respecting activity animation and reduced-motion preferences.

### v0.3.60
Removed Emotional Support Duck from A Little Joy and page navigation. Other activities are unchanged.

### v0.3.61
- Added optional Sketch Pad and Pop It Fidget pages with offline drawing and varied soft pop sounds.

### v0.3.63
- Added optional Magic Touch and Lava Lamp sensory pages with full-area canvas interaction and reduced-motion support.

## v0.3.63
Dancing Chitty uses the full available activity area with a compact top title and no separate instruction row.

## v0.3.64
- Improve Magic Touch and Lava Lamp canvas sizing, initial visibility and touch handling.

## v0.3.65
- Pop It Fidget uses a continuous rainbow tie-dye texture instead of colored stripes. Popped states and sounds are unchanged.

### v0.3.66
Visual sketch controls, short activity instructions, varied magic colors and dispersal, and deformable, splitting lava.

### v0.3.67
Removed Lava Lamp from A Little Joy. Magic Touch and all other activities remain available.


### v0.3.68
- Renamed A Little Joy to Activities and moved Info to the final Settings tab.
- Placed Pages & Buttons before Voice.

### v0.3.69
- Added optional Happy Xylophone: C4–C5 chromatic octave, 13 notes, touch slides and polyphonic synthesized tones. Enable Activity sounds to hear notes.

### v0.3.70
- Aligned chromatic xylophone accidentals between their neighboring natural notes in groups of two and three; all 13 bars use a continuous rainbow palette.

### v0.3.71
- Display E♭ above D♯ and B♭ above A♯ on Happy Xylophone.

### v0.3.72
- Recalculate editor grid geometry after attachment and viewport settling; observe both main and grid dimensions. Preserve saved placements and spans.

### v0.3.73
- Pop It adapts its grid to the activity viewport and keeps bubbles circular during rotation without resetting popped states.

### 0.3.74
- Both page layout editors use one bottom-left drag handle with a floating preview; the bottom-right resize handle remains. Drops snap to available grid cells.

### 0.3.75
- Added Letters & Numbers, a toggleable default communication page with 36 locked, movable and resizable character buttons. Uses existing speech settings and pagination; characters remain visible in every display mode.

### 0.3.76
- Letters & Numbers speaks lowercase letter input to avoid capital announcements; uppercase visual labels remain.
- Dedicated top arrow cycles character subpages; main navigation moves between communication pages.

### 0.3.77
- Pop It Fidget reserves an additional 5px of total clearance in both dimensions to prevent clipping while preserving circular bubbles and responsive layout.

### v0.3.78
- Pop It measures the actual activity stage, fits 48 circular bubbles with 10px clearance on every edge, and recalculates on resize without resetting popped states.

### v0.3.79
- Pop It uses explicit grid dimensions and 24px clearance on each edge; preserves circular bubbles and rotation behavior.

### v0.3.80
Pop It: reclaimed surrounding frame space, removed clipping and eliminated the previous 24px sizing inset; circular responsive grid and popped states retained.

### 0.3.81
- Pop It: remove native button appearance and transparent border; paint tie-dye texture to the full circular border box without changing bubble dimensions.

### 0.3.82
- Custom pages use expandable cards with button counts, grouped appearance and layout controls, and separated deletion actions.

### 0.3.83
- Renamed Pop It Fidget to Bubblewrap Fidget. Existing activity preferences and behavior are unchanged.

### 0.3.84
- Renamed Bubblewrap Fidget to Popping Fidget; activity ID, preferences and behavior are unchanged.

### 0.3.85
- Renamed Bubble Break to Soap Bubble Pop, Rainbow Room to Rainbow Splash, and Magic Touch to Magic Trails. Activity IDs, saved preferences and behavior are unchanged.

### 0.3.86 — Communication profiles
Optional local profiles in Settings. Existing settings become My Profile. Create, switch, duplicate, rename, export/import and delete profiles; optional picture and startup preference. Existing Backup exports the active profile only. Export each profile separately for external recovery. Profiles share the existing redundant local/IndexedDB storage and are not encrypted or access-isolated. Reset affects the active profile only.

### 0.3.87
Consolidated Backup into Profiles. Individual and collection JSON file export/import and copy/paste, legacy backup import, and persistent storage request. Collection restore replaces all profiles after confirmation.


### v0.3.88
- Saved profiles now appear above creation, import and backup controls in Settings.

### v0.3.89
Consolidated profile transfers into Import and Export flows with profile selection, all-profile backups, file and JSON clipboard options, and confirmation for replacement.

### v0.3.90
- All-profile imports require typing `REPLACE ALL PROFILES` exactly after JSON validation, for both file and pasted JSON imports. Cancelling or entering a different phrase leaves existing profiles unchanged.

### v0.3.91
- Compact JSON for individual and all-profile file and clipboard exports. Existing formatted and compact JSON imports remain supported.


### v0.3.92
- Added the December 19, 2026 Personalization & Play Update announcement to the Info tab.

### v0.3.93
- Fixed page editor toolbar stacking and clipped drag previews below the toolbar to prevent overlap with Cancel and Save.

### v0.3.94
- Optional swipe navigation and hide Next/Back controls in Accessibility. Swipe on activity titles/instructions to preserve play gestures.
- Disable accidental text selection and browser gesture zoom where supported; editable fields retain selection.
- Activity sounds and animations default on for new profiles; saved preferences remain intact.

### v0.3.95
- Soap Bubble Pop: bubbles grow in place at random positions before gently drifting. Reduced-motion mode displays full-size stationary bubbles.

### v0.3.96
- Moved activity titles beside reset/clear controls at the bottom, retaining the xylophone title at the top and title/instruction swipe navigation.

### v0.3.97
- Added the December 21, 2026 Small QOL Updates announcement and acknowledgments to Info, retaining the December 19 announcement.

### v0.3.98 — Visual Refresh
Four profile-specific visual styles (Classic, Soft Touch, Glass, Bold), optional interface motion, dimensional controls and theme-aware surfaces. Existing profiles retain Classic; newly created profiles use Soft Touch. High contrast theme remains unmodified by decorative treatments.

### 0.3.99 — Visual style refinement
Compact style picker with selection checkmark; stronger sculpted, glass and bold finishes. Existing scrolling and profile settings unchanged.

### 0.4.0
- More visible optional interface motion: button compression and rebound, page transitions and expanding sections. Respects reduced motion; activity animation preferences are unchanged.
