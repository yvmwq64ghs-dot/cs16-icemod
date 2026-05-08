# [ICE] Officer Mod Pack — Chrome Extension

A Chrome extension version of the PLAY-CS userscript: clean HUD, custom crosshairs, night vision, radio, bodycam mode, and a unified menu.

## Files

```
ice-officer-extension/
├── manifest.json     # Manifest V3 declaration
├── content.js        # Main script (runs on game.play-cs.com)
├── popup.html        # Toolbar icon popup (shows hotkeys)
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

## Local install (for testing)

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (top-right)
3. Click **Load unpacked**
4. Select the `ice-officer-extension/` folder
5. Open `https://game.play-cs.com` — the boot loader should appear
6. Press `;` in-game to open the menu

## Required in-game settings

So the game's built-in crosshair doesn't fight with the custom one, set the following on the game's settings page: **https://play-cs.com/en/settings**

| Setting | Value |
|---------|-------|
| Crosshair size | Small |
| Crosshair color | Black |
| Translucent crosshair | ON |
| Dynamic crosshair | OFF |

This hides the default crosshair behind the extension's overlay. These same instructions are shown in the toolbar popup and inside the in-game master menu (under "Required Game Setup").

## Hotkeys

| Key | Action |
|-----|--------|
| `;` | Toggle master menu |
| `N` | Toggle night vision |
| `,` | Previous radio station |
| `.` | Next radio station |
| `/` | Play / pause radio |
| `=` | Show / hide radio HUD |

## Publishing to the Chrome Web Store

### Before you submit

A few things you should be aware of — the store has gotten stricter, and these are the most likely sources of rejection:

1. **Game ToS / anti-cheat.** Check PLAY-CS's Terms of Service. Many online games prohibit client-side modifications; even cosmetic ones (custom crosshairs, HUD changes) can violate ToS and get accounts banned. The Chrome Web Store can also pull extensions if the target site complains. This is on you to verify before publishing.

2. **The "Star of David Crosshair" option** in the original userscript was a problem: a religious symbol used as a gunsight is the kind of thing that triggers store reviewers and gets extensions rejected for hate-related policy violations regardless of intent. I renamed it to "Star Crosshair" and removed the "Thnx to Soap" credit line — you should consider removing the option entirely for the store version.

3. **Single purpose.** The store requires extensions to have one clear purpose. "PLAY-CS HUD enhancements" is fine — make sure your store description frames it that way rather than as a grab-bag.

4. **Permissions justification.** You'll be asked to justify `storage` and the `host_permissions` for `game.play-cs.com`. Keep it simple: "stores user preferences locally" and "modifies the PLAY-CS game UI."

5. **External audio streams.** The radio plays from third-party Icecast/Shoutcast URLs. Some of those stations may go offline or change URLs over time. Not a rejection risk, but expect to update the station list.

### Submission steps

1. Bump the version in `manifest.json` if you make changes (store requires new version on every update).
2. Zip the **contents** of `ice-officer-extension/` (not the folder itself) — `manifest.json` must be at the root of the zip.
   ```bash
   cd ice-officer-extension
   zip -r ../ice-officer-extension.zip . -x "*.py" "README.md"
   ```
3. Register at the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) ($5 one-time fee).
4. Click **New item** → upload the zip.
5. Fill out the listing:
   - **Description** — what the extension does, in plain English
   - **Category** — likely "Fun" or "Productivity"
   - **Screenshots** — 1280x800 or 640x400, at least one required. Capture the menu, crosshair, night vision, and bodycam in-game.
   - **Privacy policy** — required because you use `storage`. A simple one-pager stating "we store preferences locally, no data leaves your device" is sufficient. You'll need to host it somewhere (GitHub Pages works).
   - **Single purpose** — "Custom HUD, crosshairs, and radio for PLAY-CS"
   - **Permission justifications** — see above
6. Submit for review. First-time reviews typically take a few days to a couple of weeks.

### What might get rejected

- **Misleading metadata** — don't claim features the extension doesn't have
- **Bundling unrelated functionality** — the radio is borderline; you can defend it as "ambient audio for the game" but it is a stretch
- **Trademark issues** — "PLAY-CS" in the name might prompt a question; you may want to use "for PLAY-CS" phrasing (already in the manifest) or get permission from the game's operator
- **Religious/political symbols as weapons or targets** — see point 2 above

## Notes on the conversion

- Removed the `// ==UserScript==` header (Tampermonkey-only)
- Removed `@grant none` (no longer relevant)
- Wrapped initialization in a `ready()` helper since content scripts at `document_idle` should have `document.body`, but defensive code is cheap
- Kept `localStorage` for config — it works inside the page origin from the isolated content-script world, and it's the simplest path for a 1-to-1 port. If you want config to sync across devices later, swap to `chrome.storage.sync`.
- Added `crossOrigin = "anonymous"` to the audio element to reduce CORS console noise from radio streams

## Credit

Original userscript by NinJew (v1.2).
