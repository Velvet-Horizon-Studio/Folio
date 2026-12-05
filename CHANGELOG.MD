# Changelog

All notable changes to Folio are documented here.

---

## [1.2.4] — 2026-12-05

### Added
- **Rotate in the editor.** "Edit / Adjust…" has a Rotate section at the top of both tabs: turn the picture 90° either way, flip it horizontally or vertically, and straighten a tilted horizon with a slider (up to 45°; the picture is trimmed to the largest rectangle inside it, so no corners are left empty). Rotation is saved with any crop, resize and adjustments, and Overwrite turns the file itself, keeping PNG generation parameters.

### Improved
- **Wider scroll bars** (10 px instead of 6), a little brighter, with a thumb that stays long enough to grab in folders with thousands of pictures.

### Fixed
- **Arrow keys skipped thumbnails.** → and ← (and the slideshow) now always go to the next thumbnail in the grid. Before, they followed a different sort order, so in folders mixing upper and lower case names, or names with spaces, underscores, hyphens or accents, they could jump several thumbnails at a time; pictures added or renamed while Folio was open were also out of step. The image counter now matches the grid position too, and "Start from the first image" opens the first thumbnail.
- **Startup and the current image.** Switching a folder on or off, or turning shuffle on or off, no longer jumps the viewer back to the first (or last) image; it stays on the picture you were looking at. "Resume last image" opens the first thumbnail when the saved picture no longer exists, and it now remembers the picture even after a session with every folder switched off, or when Folio is closed before a folder finishes loading.
- **Transitions.** Moving on while a transition was still playing (a quick arrow key, or a slideshow faster than the transition) made the half-shown picture vanish and brought back the one before it; with a slideshow faster than the transition, the first picture stayed stuck behind every other one. Now the pictures on screen fade out smoothly from wherever they were. When a portrait follows a landscape (or the other way round), the old picture beside the new one fades out with it instead of disappearing all at once at the end. Pictures no longer keep a leftover effect after the transition (Flip and Blur left one, which could soften zoomed-in pictures).

---

## [1.2.3] — 2026-11-20

### Added
- **Metadata search.** A search box above the Folders and Browse buttons finds pictures by their metadata: Stable Diffusion and ComfyUI prompts and settings, camera and lens, date taken, titles, keywords, descriptions, comments, file names and dimensions. Results show in the Browse grid as you type, and the viewer, arrow keys and slideshow stay within them. Every word must match; use "quotes" for a phrase and -word to leave pictures out. Ctrl+F jumps to the box, Escape clears it.
- **More in the info panel.** It now also lists camera, date taken, lens, title, keywords, author, copyright, comments and software (from EXIF, XMP and PNG text), and shows the generation parameters of Automatic1111 JPEG and WebP files, not just PNGs.

### Improved
- The info panel opens faster for large PNGs: only the metadata is read, not the whole file.

---

## [1.2.2] — 2026-11-17

### Changed
- **Thumbnails are kept with your pictures.** Each folder now stores its thumbnails in one hidden file, `Folio.thumbs`, next to the pictures, instead of thousands of separate files in `%APPDATA%\Folio\thumbnails`. The old files there are deleted, and thumbnails are made again the first time you browse each folder. Renaming, moving or deleting pictures in Folio keeps the file up to date, and thumbnails of pictures that are gone are cleared out automatically. Folders Folio can't write to (read-only drives, protected folders) keep their thumbnail file in `%APPDATA%\Folio\thumbnails`. F5 rebuilds the thumbnails of the loaded folders.

### Added
- **Drop a picture on the window to open it.** Drag an image from Explorer onto Folio and it shows in the viewer. If its folder isn't loaded yet (or is switched off), Folio adds it, so the pictures next to it are an arrow key away. Dropping folders still adds them.

---

## [1.2.1] — 2026-11-15

### Improved
- **Large folders are fast.** With thousands of photos, the Browse grid only draws the thumbnails near the screen, so scrolling stays smooth and moving to another image no longer redraws the whole grid. Measured on 3,000 12-megapixel photos:
  - Going to the next image takes under 10 ms instead of 120–240 ms.
  - The first screen of new thumbnails appears in about 1 second instead of 4.7.
  - Memory use is about 15% lower.
- **Next and previous images are prepared in advance**, so the arrow keys and the slideshow show them instantly.
- **Smooth scrolling** through the thumbnails, with no flicker: thumbnails already loaded show up instantly as they scroll back into view.
- Thumbnails you can see are generated before the ones just off screen.

---

## [1.2.0] — 2026-11-14

### Changed
- **Rebuilt on Rust**: Folio now runs on Tauri, with a Rust backend and Windows' built-in WebView2 engine, instead of Electron. The download drops from 71 MB to about 7 MB, and there's still no installer. Everything works as before, and your folders, settings and thumbnail cache carry over from 1.1.
- **Folder reordering** in the sidebar now follows the mouse with plain pointer dragging; it works the same as before.

### Improved
- **Convert** also accepts WebP, GIF and TIFF files (as well as PNG, JPEG and BMP).
- **Image info** shows the dimensions of WebP and AVIF files.
- **Copy file** uses the Windows clipboard directly instead of starting PowerShell, so it's instant.
- Files whose names contain `#` or `%` now open in the viewer.

### Requirements
- The Microsoft Edge WebView2 Runtime, which comes with Windows 11 and up-to-date Windows 10.

---

## [1.1.4] — 2026-11-01

### Added
- **Adjustments**: the image editor (now "Edit / Adjust…" in the thumbnail menu) has a new Adjust tab with Exposure, Contrast, Highlights, Shadows, Whites, Blacks, Temperature, Tint, Vibrance, Saturation, HDR, Clarity, Sharpen, Vignette, Fade, Sepia and Grain sliders, plus presets (Vivid, HDR, Dramatic, B&W, Sepia, Warm, Cool, Matte, Film). The preview updates live on the GPU, "Hold to compare" shows the original, and double-clicking a slider resets it. HDR and Clarity use an edge-preserving filter, so they add local contrast without halos around edges. Adjustments are rendered at full resolution when saving, combined with any crop and resize, and work with Save as new and Overwrite. Transparency and PNG generation parameters are kept.

---

## [1.1.3] — 2026-10-27

### Added
- **Resize / Crop editor**: right-click a thumbnail and choose "Resize / Crop…". Drag or draw the crop box, or type exact X/Y/W/H values. Choose an aspect-ratio preset, set the output size in pixels or by percentage, and pick PNG, JPEG or WebP with adjustable quality. **Save as new…** writes a separate file. **Overwrite** replaces the original and moves it to the Recycle Bin first. Stable Diffusion parameters in PNG files are kept.
- **Bulk resize**: select several thumbnails and use "⤡ Resize…" in the bulk action bar. Scale by a percentage or fit the longest side to a pixel size; images already within the size are skipped. Save as new `_resized` files (keeping the format, or as PNG, JPEG or WebP) or overwrite the originals in place, with the originals moved to the Recycle Bin. PNG generation parameters are kept.
- **Thumbnail reload**: a ↻ button in the Browse footer and F5 anywhere in the app clear and regenerate thumbnails.

### Changed
- **Faster thumbnails**: thumbnails are now generated in parallel background workers instead of one at a time in the main process. A cold load of a 101-image folder dropped from ~4.7 s to ~2.0 s, and the app stays responsive while it runs (main-process stalls went from up to 2.8 s to under 30 ms). Thumbnails are stored as small WebP files, so the cache is ~9× smaller (17.1 MB → 1.9 MB for 101 images) and warm loads are about twice as fast. They're also sharper (320 px), and they refresh automatically when a file is edited outside Folio.
- **Self-cleaning thumbnail cache**: a new thumbnail replaces the image's old one instead of leaving it behind. Thumbnails unused for 90 days (deleted images, folders no longer loaded) are cleaned up automatically, and files from the old cache format are removed on first launch.
- **Visible thumbnails first**: when you scroll quickly through a large folder, thumbnails you've already scrolled past are dropped from the queue, so the ones on screen load right away. Fast-scrolling a 606-image folder, the thumbnails at the bottom were ready in 0.3 s instead of 9.2 s.
- **More robust thumbnail generation**: if a background worker crashes or gets stuck on a file for 30 s, it's replaced automatically and the other thumbnails keep loading.

### Fixed
- **WebP and other thumbnails**: thumbnails for WebP, AVIF and GIF files (including ones with a misleading `.jpg` extension) no longer stay blank.

---

## [1.1.2] — 2026-06-29

### Added
- **Keep Awake** — a toggle in the controls bar that stops the monitor from going to sleep while a slideshow is playing. The display is only kept awake while playback is running, and the setting is remembered between sessions.
- **Real (1:1) size** — double right-click an image to switch it to its native pixel size, then double right-click again to return to the fitted view. A single right-click still resets zoom and position.
- **In-app help** — a "?" button next to Keep Awake opens this guide (the README) as an overlay on top of the image. Dismiss it with the ✕, a click outside, or Escape.

### Changed
- **Removed the Fullscreen button** from the controls bar; fullscreen is still available by double-clicking the image (and Escape still exits it).

---

## [1.1.1] — 2026-06-05

### Added
- **Drag to reorder folders** — drag the ⠿ handle on any folder row in the sidebar to change its position; the thumbnail groups in the Browse tab follow the same order.
- **Move folder contents** — right-click any folder in the sidebar and choose "Move all to ▶" to move every image inside it to another loaded folder in one operation.

### Fixed
- **Bulk move to folder** — Ctrl-click to select multiple thumbnails, then use the "📁 Move to…" button in the bulk action bar to move them all to another folder in one operation.
- **Resume last image** — config was saving `lastImagePath: null` before the async scan finished on startup, wiping the saved position every launch.
- **Start from last image** — was picking a random position when shuffle was enabled; now always resolves to the visually-last image in the sorted thumbnail order.
- **Startup behavior setting** — changing the option no longer triggers a full image rescan.

---

## [1.1.0] — 2026-06-02

### Added
- **Move to folder** — right-click any thumbnail to move the image to another loaded folder. The submenu lists every other active folder by name; the image list updates instantly without a restart.
- **Spacebar play/pause** — press Space anywhere in the app to start or stop the slideshow. The shortcut is ignored when a text input (e.g. the rename field) is focused.

---

## [1.0.0] — 2026-05-01

Initial public release.

### Features
- Multi-folder slideshow viewer with ten transition effects (fade, slide, zoom, blur, rotate, flip)
- Adjustable slideshow speed and transition duration
- Shuffle mode
- Fullscreen mode with auto-hiding controls
- Thumbnail browser grouped by folder with lazy-loaded, disk-cached thumbnails
- Resizable sidebar and adjustable thumbnail size
- Zoom (25 %–500 %) and pan with mouse wheel and keyboard
- Live folder watching — grid updates automatically when files are added or removed
- AI image metadata reader — parses Stable Diffusion PNG tEXt chunks (prompt, negative prompt, generation parameters)
- Inline rename, delete to Recycle Bin, single and bulk convert (PNG / JPEG)
- Copy file to Windows clipboard (CF_HDROP, paste-compatible with Explorer)
- Persistent settings — restores folders, last viewed image, sidebar width, and thumbnail size on relaunch
- Drag-and-drop folders onto the app window to add them
- Arrow key navigation (← →), double-click to toggle fullscreen
