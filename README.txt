Armaan FinMitra — website repository
====================================
Live site: https://armaanfinmitra.github.io/
Owner: Saikat Das

WHAT IS IN THIS REPO
  index.html      main page — insurance, loans, financial advice, videos
  deals.html      current offers
  faq.html        frequently asked questions (FAQPage schema)
  help.html       help and contact
  lead-form.html  lead capture form
  sitemap.xml     page list submitted to Google
  robots.txt      crawler rules
  img/            36 images (logos, illustrations, video poster frames)
  videos/         22 short videos, 9:16 vertical, 45s each
                  Armaan_FinMitra_01..11_*.mp4        = loans
                  Armaan_FinMitra_Insurance_01..10_*  = insurance
                  Armaan_FinMitra_Company_Profile_90s_Video.mp4 = about us

HOW TO PUBLISH A CHANGE
  Option A — browser (no tools needed)
    1. Open https://github.com/armaanfinmitra/armaanfinmitra.github.io
    2. Add file -> Upload files, drag the changed file in, commit.
  Option B — git
    git add . && git commit -m "describe the change" && git push
  GitHub Pages redeploys automatically in about a minute.

HOW TO ADD A NEW VIDEO
  1. Name it Armaan_FinMitra_<product>.mp4
     Format: 9:16 vertical, 1080x1920, 30fps, H.264 + AAC, under 60s.
  2. Put it in videos/
  3. In index.html find the product's <figure> block and point the
     <video src="..."> at the new file. Keep the poster frame.
  4. The "Watch the 45s video" link is an anchor to that figure's id —
     keep the id unchanged or update the link to match.
  5. Commit and push.

RULES THAT MATTER FOR A FINANCIAL SITE
  * Never promise approval, guaranteed returns, or a fixed rate.
  * Say "subject to eligibility" and "terms apply" where relevant.
  * No insurer or bank logo unless you are an authorised agent for them.
  * Keep the phone number and address identical everywhere (site, Google
    Business Profile, Facebook, WhatsApp).

HOUSEKEEPING DONE
  2026-12-12  Images moved out of index.html into img/ (page 1.3MB -> 62KB)
  2026-12-12  Videos moved into videos/
  2026-12-12  sitemap.xml now lists all five pages
