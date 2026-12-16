# FocusCheck 1.1

**Keep the sharp ones. Edit anywhere.**

FocusCheck looks at a whole shoot and sorts it into **In focus**, **Fixable** and **Rejected**, so you only edit the good ones — in Lightroom, Capture One, Photo Mechanic, LocalRAW or anything else. Everything happens on your computer. Nothing is uploaded. Your photos are never changed.

Part of the [ImageStream Local Suite](https://the-artmedium.github.io/ImageStream/).

## Download
- **Mac:** [FocusCheck-macOS.dmg](https://github.com/The-ArtMedium/ImageStream/releases/download/focuscheck-latest/FocusCheck-macOS.dmg) — signed and checked by Apple. Open it, drag FocusCheck to Applications.
- **Windows:** [FocusCheck-Setup-Windows.exe](https://github.com/The-ArtMedium/ImageStream/releases/download/focuscheck-latest/FocusCheck-Setup-Windows.exe) — if Windows shows a blue screen, click *More info*, then *Run anyway*.

## How it works
1. **Choose folder…** (or drag a folder onto the window). RAW (CR2, CR3, NEF, ARW, DNG, RAF, ORF, RW2…) and JPEG, PNG, TIFF.
2. **Check focus.** When there are people, sharpness is measured on the faces and eyes (a small face finder that runs on the computer). Otherwise on the whole photo. The limits are set by the shoot itself, so a dark arena and a sunny beach are each judged fairly.
3. **Correct anything:** select photos, press **G** (In focus, green), **Y** (Fixable, yellow), **R** (Rejected, red) — the same keys as LocalRAW. *Back to the measured group* gives the choice back to the measurement.
4. **Take it to your editor:**
   - **Color labels** — a small `.xmp` file next to each RAW: In focus = Green, Fixable = Yellow, Rejected = Red (and Lightroom's Rejected flag). Read by Lightroom Classic, Bridge, Capture One and Photo Mechanic. If the photos were already in Lightroom: *Metadata › Read Metadata from Files*.
   - **Copy or move into folders** — one folder per group; `.xmp` files travel with the photos.
   - **Rejected to the Trash** — they can still be taken back from the Trash.
   - **Add to my archive** — the folder goes into your archive on this computer; [LocalArchive](https://the-artmedium.github.io/ImageStream/LocalArchive/localarchive.html) searches it and exports it to Excel.

What it also tells you: focus landed behind the person · slow shutter, probably movement · fast shutter, probably missed focus · ★ BEST frame of each burst.

## The suite's shared memory
FocusCheck writes its groups to `Documents/LocalSuite/index.db`, the database every tool of the suite shares (with a 512 px thumbnail of each photo in `Documents/LocalSuite/thumbnails`). Open the folder again later and the groups are still there; LocalRAW sees them too, and stars given in LocalRAW go into the `.xmp` labels as the rating.

## Languages
English, Español, Français, Português, العربية, 中文, हिन्दी — follows the computer, or choose in ⚙ Settings.

## Licence
Free to use. You may not modify, redistribute or sell it. All rights reserved — Satdiva / ImageStream. Contact: jeenajah@gmail.com · Support: [ko-fi.com/satdiva](https://ko-fi.com/satdiva)
