FOLIO - Your images, beautifully kept.

![Folio](https://github.com/Velvet-Horizon-Studio/Folio/blob/main/Folio.png?raw=true)

Folio is a lightweight Windows desktop application built for people who work
with large image collections. Whether you are curating AI-generated artwork,
reviewing a photography shoot, or simply browsing years of saved pictures,
Folio gives you a clean, fast, and distraction-free environment to view,
organise, and manage your files — without touching a file manager.

It was designed with one principle in mind: stay out of the way and let the
images speak for themselves.


--------------------------------------------------------------------------------
  FEATURES
--------------------------------------------------------------------------------

  SLIDESHOW VIEWER
  ----------------
  Load images from one or more folders and let Folio run them as a continuous
  slideshow. Choose from multiple transition effects (fade, slide, zoom) and
  dial in the exact speed you want. The viewer fills your screen edge to edge,
  and in fullscreen mode the controls quietly disappear after a few seconds of
  inactivity so nothing competes with the image.

  Use the left and right arrow keys to step through images manually at any time,
  or press Space to pause and resume the automatic slideshow. Double-click any
  image to toggle fullscreen instantly. Right-click to snap the zoom back to
  100 % centered whenever you need a clean starting point.

  Toggle Keep Awake in the controls bar to stop your monitor from going to
  sleep while a slideshow is playing — ideal for unattended display on a second
  screen or kiosk. The screen is only kept awake while the slideshow is
  actually running; pause it and normal power saving resumes.

  THUMBNAIL BROWSER
  -----------------
  A collapsible sidebar shows every image as a thumbnail, grouped by folder.
  The grid is lazy-loaded — thumbnails are generated on demand and saved, so
  the second time you open a folder they appear immediately without any
  waiting. You can resize the sidebar and adjust thumbnail size with a slider
  at the bottom of the panel. The active image is always highlighted and kept
  in view as the slideshow advances.

  Each folder keeps its thumbnails in a single hidden file, Folio.thumbs,
  next to its pictures, so they travel with the folder. Renaming, moving and
  deleting pictures in Folio keeps it up to date, and thumbnails of pictures
  that are gone are cleared out automatically. Folders Folio can't write to
  (a read-only drive, a protected system folder) keep their thumbnail file in
  %APPDATA%\Folio\thumbnails instead. Press F5 to rebuild the thumbnails of
  the loaded folders. Deleting a Folio.thumbs file is always safe: Folio
  simply makes the thumbnails again.

  Click any thumbnail to jump straight to that image in the viewer. Ctrl-click
  to build a multi-selection for bulk operations.

  ZOOM AND PAN
  ------------
  Scroll the mouse wheel over any image to zoom in or out smoothly between
  25 % and 500 %. The Arrow Up and Down keys do the same thing from the
  keyboard. Once zoomed in, click and drag to pan around the image freely.
  Right-clicking at any time resets both zoom and position back to
  100 % centered.

  Double right-click an image to switch it to its real, native 1:1 pixel size,
  so a single image pixel maps to a single screen pixel. Double right-click
  again to return to the fitted view.

  LIVE FOLDER WATCHING
  --------------------
  Add a folder and Folio keeps watching it in the background. The moment an
  image file is added, moved, or removed from any watched folder, the
  thumbnail grid updates automatically — no manual refresh, no restart needed.
  This makes Folio a natural companion for tools that generate images, such as
  Stable Diffusion, ComfyUI, or any automated export pipeline.

  AI IMAGE METADATA
  -----------------
  Folio reads the generation parameters that Stable Diffusion and compatible
  tools embed inside PNG files (and inside JPEG and WebP files, where
  Automatic1111 stores them in the EXIF user comment). Click the info button
  on any thumbnail to open a metadata panel showing:

    - Positive prompt
    - Negative prompt
    - Sampler, steps, CFG scale
    - Seed, model name, and any other recorded parameters

  You can select and copy any part of the text directly, or save the full
  parameter block to a .txt file with a single click.

  The panel also lists the picture's other metadata: camera make and model,
  date taken, lens, title, description, keywords, author, copyright, comments
  and the software that made it (from EXIF, XMP, Windows' file properties and
  PNG text). ComfyUI pictures show the size of their embedded prompt and
  workflow.

  SEARCH
  ------
  The search box above the Folders and Browse buttons finds pictures by their
  metadata: prompts and negative prompts, generation settings (sampler, model,
  seed…), ComfyUI prompts, camera and lens, date taken, titles, keywords,
  descriptions and comments, plus the file name and dimensions (for example
  1024x768). Press Ctrl+F to jump to it.

  Results show in the Browse grid as you type, and the viewer, the arrow keys
  and the slideshow stay within them; the counter shows your position among
  the matches. Every word must match, in any order and regardless of case.
  Put a phrase in "quotes" to match it as written, and put - before a word to
  leave out pictures containing it:

    fox castle          pictures mentioning both fox and castle
    "red hat" -blurry   the phrase red hat, without blurry
    canon 2024:07       Canon pictures taken in July 2024

  Press Escape (or click ✕) to clear the search. The first search of a large
  folder reads each picture's metadata once, which takes a moment; after
  that, searching is instant.

  FILE MANAGEMENT
  ---------------
  Every common file operation is available directly from the thumbnail browser,
  without opening a separate file manager:

    Rename       Click the pencil icon on any thumbnail. Edit the name inline
                 and press Enter to confirm, or Escape to cancel.

    Delete       Click the trash icon on any thumbnail to move it to the
                 Recycle Bin after a confirmation prompt. Select multiple
                 thumbnails and use the Delete button in the bulk action bar
                 to remove them all at once.

    Convert      Right-click a single thumbnail and choose Save as PNG or
                 Save as JPEG to convert it with a save dialog. Or select
                 multiple images and use the bulk action bar to convert them
                 all in place with no dialog.

    Move         Right-click any thumbnail and choose Move to folder to send
                 it to another loaded folder. Select multiple thumbnails and
                 use the Move to… button in the bulk action bar to move them
                 all at once.

    Copy file    Right-click any thumbnail and choose Copy file to place it
                 on the Windows clipboard exactly like Ctrl+C in Explorer.
                 Navigate to any folder and paste with Ctrl+V.

    Edit /       Right-click any thumbnail and choose Edit / Adjust… to open
    Adjust       the editor. It has two tabs, Crop & Resize and Adjust; the
                 save options at the bottom apply to both.

                 Rotate (at the top of both tabs): turn the picture 90° either
                 way, flip it horizontally or vertically, and level a tilted
                 horizon with the Straighten slider (up to 45° either way;
                 double-click it to reset). Straightening trims the picture to
                 the largest rectangle that fits inside it, so no empty
                 corners are left. Rotation is saved together with any crop,
                 resize and adjustments; Overwrite turns the file itself.

                 Crop & Resize: drag the crop box, its corner and edge handles,
                 or draw a new box on the image. You can also type exact X, Y,
                 W and H values. Pick an aspect ratio (Free, Original, 1:1,
                 4:3, 3:2, 16:9 and their portrait versions) to lock the box.
                 Set the output size in pixels or with the 25/50/75/100 %
                 buttons, and choose PNG, JPEG or WebP with a quality slider.
                 Save as new… writes a separate file, and Overwrite replaces
                 the original, which goes to the Recycle Bin so the change can
                 be undone. PNG generation parameters are kept when saving to
                 PNG.

                 Adjust: sliders for Exposure, Contrast, Highlights, Shadows,
                 Whites, Blacks, Temperature, Tint, Vibrance, Saturation, HDR,
                 Clarity, Sharpen, Vignette, Fade, Sepia and Grain, with a live
                 preview. Presets (Vivid, HDR, Dramatic, B&W, Sepia, Warm,
                 Cool, Matte, Film) set the sliders as a starting point.
                 Double-click a slider to reset it, and hold Hold to compare
                 to see the original. Adjustments are applied at full
                 resolution when you save, together with any crop and resize.

    Bulk resize  Select several thumbnails (Ctrl-click) and use the Resize…
                 button in the bulk action bar. Scale them by a percentage or
                 fit their longest side to a pixel size; images already
                 smaller are skipped, never enlarged. Save them as new
                 _resized files (same format, or PNG, JPEG or WebP), or
                 overwrite the originals in their own format, with the
                 originals going to the Recycle Bin.

  FOLDER MANAGEMENT
  -----------------
  Drag the ⠿ handle on any folder row in the sidebar to reorder it. The
  thumbnail groups in the Browse tab follow the same order automatically.

  Right-click any folder and choose Move all to to move every image inside
  it to another loaded folder in a single operation.

  Drag folders from Explorer onto the window to add them. Drop a picture
  instead to open it in the viewer: its folder is added (or switched back on)
  if it isn't showing already, so the pictures next to it are one arrow key
  away.

  PERSISTENT SETTINGS
  -------------------
  Folio saves its state when you close it and restores everything when you
  reopen it: the folders you had loaded, which image you were viewing, the
  sidebar width, and the thumbnail size. You pick up exactly where you left off
  every single time.

  Choose your preferred startup mode: resume the last image you were viewing,
  always start from the first image, or jump to the last image in the
  collection.


--------------------------------------------------------------------------------
  SHORTCUTS
--------------------------------------------------------------------------------

  KEYBOARD
  --------
    Left Arrow   Previous image (pauses the slideshow)
    Right Arrow  Next image (pauses the slideshow)
    Up Arrow     Zoom in
    Down Arrow   Zoom out
    Space        Play / pause the slideshow
    Escape       Exit fullscreen — or close the window if not in fullscreen.
                 Also dismisses an open context menu and closes the
                 image editor.
    Enter        Confirm an inline rename
    Escape       Cancel an inline rename
    Ctrl+F       Search metadata (Escape clears the search)

  Arrow and Space shortcuts are ignored while you are typing in a text field
  (for example, renaming an image).

  MOUSE
  -----
    Wheel scroll        Zoom in / out, between 25 % and 500 %
    Click + drag        Pan around the image while zoomed in
    Double-click        Toggle fullscreen
    Right-click         Reset zoom and position to 100 % centered
    Double right-click  Toggle real, native 1:1 pixel size

  In the thumbnail browser and folder list:

    Click thumbnail     Jump to that image in the viewer
    Ctrl-click          Add / remove a thumbnail from the multi-selection
    Right-click thumb   Open the file menu (Copy, Edit / Adjust, Convert, Move)
    Right-click folder  Open the folder menu (Move all to)
    Drag ⠿ handle       Reorder folders in the sidebar
    Drag from Explorer  Drop folders onto the window to add them, or a
                        picture to open it


--------------------------------------------------------------------------------
  GETTING STARTED
--------------------------------------------------------------------------------

  System requirements
  -------------------
  Windows 10 or Windows 11 (64-bit), with the Microsoft Edge WebView2 Runtime.
  WebView2 comes with Windows 11 and with up-to-date Windows 10; if it's missing,
  install the Evergreen Runtime from Microsoft's website.

  Installation
  ------------
  There is no installer. Download Folio_x.x.x_Portable.exe (about 7 MB), place
  it anywhere you like — your Desktop, a folder, or a USB drive — and
  double-click to run. Folio writes its settings to %APPDATA%\Folio, and a
  hidden Folio.thumbs thumbnail file in each folder you browse. Upgrading keeps
  your folders and settings.

  To uninstall, delete the .exe file. To also remove its data, delete
  %APPDATA%\Folio, %LOCALAPPDATA%\com.velvethorizon.folio and the Folio.thumbs
  files in your picture folders.


--------------------------------------------------------------------------------
  TECH STACK
--------------------------------------------------------------------------------

  Shell         Tauri 2  (Rust backend, Microsoft Edge WebView2)
  UI            React + Vite
  Packaging     Single portable .exe
  Clipboard     Win32 clipboard API (CF_HDROP)
  Metadata      PNG text chunk parser (Rust)
  Thumbnails    Web Workers (decode, resize, WebP), one Folio.thumbs file
                per folder
  Adjustments   WebGL2 shader with a guided-filter local tone map


--------------------------------------------------------------------------------
  LICENSE
--------------------------------------------------------------------------------

  Released under the MIT License.
  Free to use, modify, and distribute — see the LICENSE file for full terms.


--------------------------------------------------------------------------------
  BUILT BY
--------------------------------------------------------------------------------

  Velvet Horizon Studio
  https://github.com/Velvet-Horizon-Studio
