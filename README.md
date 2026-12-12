# ChittyChat v0.2.5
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

## v0.2.10
Updated developer credit to JustJason with a GitHub profile link.
