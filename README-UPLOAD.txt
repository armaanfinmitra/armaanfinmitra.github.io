ARMAAN FINMITRA - FREE FIXES PACK
Prepared 14 Dec 2026

UPLOAD ALL 9 FILES TO THE ROOT OF
https://github.com/armaanfinmitra/armaanfinmitra.github.io
(Add file -> Upload files -> drag all 9 -> Commit). Site updates in about 1 minute.
Do NOT delete the existing asset-01..37 jpg/png files or the mp4 videos.

FILES IN THIS PACK
  index.html            homepage (all free fixes applied)
  privacy.html          same policy, font now matches homepage
  disclosures.html      same disclosures, font now matches homepage
  sitemap.xml           homepage lastmod set to 2026-12-14
  og-image.jpg          NEW 1200x630 share image for WhatsApp/LinkedIn
  favicon-32.png        NEW browser tab icon
  favicon-192.png       NEW browser tab icon (large)
  apple-touch-icon.png  NEW iPhone home-screen icon
  asset-38.jpg          NEW teal Travel Insurance card image

WHAT WAS FIXED (all free, nothing else changed)
1. Footer "ADD HERE" HTML comment removed. It is now a visible disclosure line:
   "IRDAI Reg. No.: ______ ..."  <-- YOU MUST FILL THE BLANK (see below).
2. Share preview image added (og:image + twitter:card). A WhatsApp link to the
   site now shows the branded card instead of a blank box.
3. Favicon + apple-touch-icon + theme-color added. Tab and phone no longer blank.
4. Travel Insurance card now uses its own teal image instead of repeating the
   General Insurance image.
5. All 22 videos: preload="metadata" -> "none". The homepage no longer starts
   downloading video info for 22 files on a phone; videos still play on tap.
6. Hindi copy on the 11 loan cards marked lang="hi" so browsers and screen
   readers handle it correctly (page stays lang="en").
7. privacy.html / disclosures.html now use the same DM Sans + Instrument Serif
   fonts as the homepage.
8. sitemap.xml: homepage lastmod corrected to 2026-12-14.

ONE THING ONLY YOU CAN DO
  In index.html, search for the text:  IRDAI Reg. No.:
  Replace the six underscores ______ with your real IRDAI agent/POSP licence
  number. Do this before you upload, or right after. Nobody else can supply it.

STILL NOT DONE (needs content or money, not code)
  - Bengali version of the homepage (schema already claims language bn)
  - Real customer reviews with permission + Google review widget
  - Custom domain (armaanfinmitra.com)
  - Google Sheet lead backup: set var LEAD_ENDPOINT in index.html
    (Apps Script steps are in the earlier UPGRADE-NOTES.md)
