# JEK portfolio

Jonathan Eldo Kusuma's portfolio, redesigned with a cinematic technical editorial style inspired by the composition of the Arknights website. The design uses original CSS architecture, a cyan/charcoal palette, the owner's portrait, and six curated projects.

## Preview

No build or package installation is required.

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173. Vercel can serve the repository directly as a static site with the existing `vercel.json`.

## Editing content

- `index.html`: introduction, biography, skills, contact information, and project tab labels.
- `script.js`: curated project descriptions, repository/demo links, and illustrative interface previews. Previews are design studies, not screenshots of deployed applications.
- `style.css`: responsive layout, colors, typography, and CSS skyline.

Project content deliberately does not depend on the public GitHub API. Some repositories may be unavailable to signed-out visitors while GitHub reviews account visibility.

Music attempts autoplay at low volume, with a first-interaction fallback when browsers block sound. The mute control applies to the current visit; a new visit retries autoplay. Music pauses in hidden tabs and resumes when returning if enabled. The pre-existing audio asset is retained. Google Fonts are optional external resources; local font fallbacks are provided.

## Verification

Checked desktop and 390px mobile layouts, no horizontal document overflow at mobile size, mobile menu, all six project panels and repository URLs, keyboard project switching, copy-email feedback, and browser error logs. Also ran `node --check script.js` and `git diff --check`.

`jek-logo.svg` is the original geometric JEK monogram used in the header and as the favicon.

`hologram.js` renders the original JEK point cloud in Canvas 2D, with scan lines, pointer tilt, visibility-aware rendering, and a reduced-motion presentation. A visible soundtrack prompt appears when the browser blocks autoplay.

The expertise explorer offers six topics with details, previous/next navigation, and six morphing particle models. Both holograms support pointer dragging, inertia, zoom controls, pulse/reassembly, reset, and rotation pause. Keyboard: arrows rotate, +/- zoom, R resets, Enter pulses, Space toggles rotation. Scrolling over a focused canvas zooms; unfocused scrolling remains page navigation. Touch canvases retain vertical scrolling.

`motion.js` provides progressive section reveals, animated project switching and paging, pointer lighting, and clickable section markers. The header's motion toggle pauses ambient motion; reduced-motion preferences are respected. Checked direct drag rotation, zoom and reset, all six topic models, topic return, keyboard zoom, project paging, motion controls, and a 390px layout with no horizontal document overflow.
