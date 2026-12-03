---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/projects/[slug].astro"]
---

# Surface brief: home + project pages

Mode: Persuade. Audience: recruiters skimming from a CV/LinkedIn link; interviewers dig into /projects/[slug].
Action: Download CV, Email, LinkedIn as three equal actions (GitHub with contact). Proof: Hora (Graduate Showcase, 8 simultaneous users), ShakeShare (TestFlight), two IEEE papers, BINUS GPA 3.76, Apple Developer Academy.
Sections: hero, 01 Projects, 02 About, 03 Experience, 04 Research, 05 Stack, 06 Contact. Project page: summary, Role/Timeline/Stack, 01 Problem, 02 Research, 03 Decisions, 04 Outcome, next/back. Missing media renders text-only.
Out of scope: blog, dark mode, carousels, tabs, skill bars, rounded card grids.
Chosen sketch: .impeccable/mocks/decision/assigned.html

## Direction contract

THESIS: The portfolio is a Swiss poster: the grid, the numerals and the name are the structure. Refuses the greeting-plus-device-mockup hero over a row of rounded project cards.
OWN-WORLD: Uncoated off-white #F3F3F0, ink #121212, one ultramarine #1B2FD1 field owning whole regions; visible faint 12-column grid; one neo-grotesk family (Hanken Grotesk) flush left; 2px ink rules; hard edges, no shadow, gradient, blur or radius.
STORY: Recruiter sees who (name), what (Software Engineer, AI), proof (numbered project index), and acts (CV, Email, LinkedIn) without scrolling; interviewers open a project for problem, research, decisions, outcome.
FIRST VIEWPORT: Nav rule across top. Name at collision scale over two lines, second line indented three columns. Lower left cols 1–6: 01 Projects index, identical rows. Lower right cols 7–12: ultramarine field with role line, bio, three-cell action bar (CV filled white).
FORM: Swiss International Typographic Style grid poster; position 3 of 7; seed:a0b0b58f8ad98fb6. Raises: collision-scale name (fight poster); all projects visible, focus strikes one forward (cathode); hard edges only (toyism); identical row anatomy (VU meter). Signature interaction: index focus/hover strikes the row forward and dims siblings. Motion grammar: grid lines draw once on load, name sets in, section numerals step in on scroll; reduced motion = static.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
