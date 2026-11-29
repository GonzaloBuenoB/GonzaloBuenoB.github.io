# Academic website

Public academic website: https://gonzalobuenob.github.io/.

## Maintenance

- Edit `index.html` for biography, research interests and recent work; `cv.html` for experience, education, teaching and honors; `research.html` for papers and presentations; `tools.html` for tools and data. Shared styles are in `styles.css` and the theme toggle is in `site.js`; keep navigation labels and links, the footer and the analytics script consistent across pages, with `aria-current="page"` on the active link. Check publication status, authorship, titles, dates and links before publishing.
- Replace `cv.pdf` when updating the public CV; keep its stable filename and verify the link in the page.
- Store only approved public paper PDFs in `papers/`; update the corresponding links in the pages. Private or unapproved manuscripts must not be committed to this public repository, even temporarily.
- Update `photo.jpeg` only when replacing the public profile photo.
- Maintain each page's canonical URL, title and meta description (structured data is in `index.html`); keep `robots.txt` and `sitemap.xml` aligned with the public URLs and update the sitemap last-modified date when the published page changes materially.

## Before and after publishing

Preview locally (for example, `python3 -m http.server 8000` from the repository root), check layout and links, and confirm that only intended public material is included in the diff. Commit and push approved changes to `main`, then verify the live GitHub Pages site and its PDF links. Check the repository's Pages settings if deployment does not reflect the commit.

The public site is separate from the private research manuscript inventory used for conference screening. Updating a private manuscript does not authorize public release; reconcile public bibliographic details manually and publish only material approved for circulation.
