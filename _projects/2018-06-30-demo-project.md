<!-- ---
# ============================================================
#  FRONT MATTER REFERENCE — Annabel Portfolio
#  Every field used across the site, with all known options.
# ============================================================

# TITLE — Displayed on the project page heading and as the
#          hover-overlay title on the grid tile.
title: 'Demo Project'

# SUBTITLE — Short tagline shown below the title on hover and
#             on the project page. Keep it punchy.
subtitle: 'A reference template showing every front matter option and content pattern.'

# DATE — Controls sort order on the grid (newest first).
#         Format: YYYY-M-D or YYYY-M-D HH:MM:SS
date: 2018-06-30 00:00:00

# DESCRIPTION — Used for SEO meta tags. Optional; leave blank
#                or omit entirely if you don't need it.
description:

# FEATURED_IMAGE — Thumbnail shown on the grid tile.
#                   Path relative to site root. Use .webp for speed.
featured_image: '/images/demo/demo.jpg'

# PERMALINK — Explicit URL slug for this project page.
#              Always wrap in slashes: /my-slug/
#              If omitted, falls back to _config.yml pattern /project/:slug
permalink: /project/demo-project/

# LAYOUT — Which template renders this page.
#   Options:
#     wider    — 75%-width content area, skill badges link to /list/?filter= (recommended)
#     project  — default-width content, no badges (legacy)
#     page     — default-width content, badge spans (intended for _pages, not projects)
layout: wider

# ── Grid Tile Sizing ──────────────────────────────────────────
#
# GRID_WIDTH — The tile's size tier on the homepage grid. js/grid-pack.js
#              picks the exact shape from the tier and the thumbnail's shape,
#              so tiles fit together with no holes and stay in date order
#              (no tile moves more than 2 places).
#   Options:
#     auto-small  — about 1–2 cells on desktop
#     auto-medium — about 4–6 cells (also the default, and what plain auto means)
#     auto-large  — about 9–12 cells
#     auto-xl     — about 16–25 cells
#     1–12        — fixed column span on desktop (locks the shape; narrower
#                   screens still use a tier chosen from the tile's area)
grid_width: auto-medium

# GRID_HEIGHT — Only for fixed shapes: a row span (integer) used together
#               with a numeric grid_width. Leave it out for tiers.
# grid_height: 2

# GRID_MIN_ASPECT / GRID_MAX_ASPECT — Optional limits on the tile's shape
#   (width:height, e.g. "1:1", "4:3" or 1.33). By default a portrait photo
#   never gets a landscape tile (or the reverse), and a tile stays within
#   ±35% of the photo's shape. Set these for a photo that looks bad at some
#   shapes; they replace the default rules.
# grid_min_aspect: "1:1"
# grid_max_aspect: "4:3"

# GRID_ASPECT_RATIO — Optional: treat the thumbnail as this shape instead
#   of its real one (e.g. when the subject is a crop of a wide photo).
# grid_aspect_ratio: "16:9"

# ── Grid Tile Image ──────────────────────────────────────────
#
# GRID_CROP — CSS object-fit mode for the tile thumbnail.
#   Options:
#     cover      — fills the tile, crops excess (default / most common)
#     contain    — fits entire image inside tile, may letterbox
#     fill       — stretches to fill (distorts aspect ratio)
#     none       — natural size, no scaling
#     scale-down — like contain but never scales up
grid_crop: cover

# GRID_CROP_POSITION — CSS object-position for the tile thumbnail.
#                       Controls which part of the image is visible when cropped.
#   Options:
#     center       — (default)
#     top          — align to top edge
#     bottom       — align to bottom edge
#     left         — align to left edge
#     right        — align to right edge
#     top-left     — corner
#     top-right    — corner
#     bottom-left  — corner
#     bottom-right — corner
grid_crop_position: center

# ── Skill / Tag Badges ───────────────────────────────────────
#  Boolean fields. Set to true to show the badge; leave blank or omit to hide.
#  On layout: wider, each badge links to /list/?filter=<tag>.
#
#  Project type (pick one — they're mutually exclusive):
personal: true    # Personal project
THE:

#  Technical discipline tags (set any combination to true):
EMB:              # Embedded systems
DSP:              # Digital signal processing
PCBD:             # PCB design
FAB:
CS:               # Computer science / software

# SKILLS — Optional free-text skill summary, displayed as-is.
# skills: "Wireless, Embedded, Wearables"

# ============================================================
--- -->


<!-- ═══════════════════════════════════════════════════════════
     CONTENT PATTERNS REFERENCE
     Below are the section breaks and media embeds used most
     often across the portfolio, with notes on each.

     To use this file as a starting point for a new project:
       1. Uncomment the front matter (remove the outer <!-- --> )
       2. Fill in your values
       3. Replace the demo content below with your writeup
     ═══════════════════════════════════════════════════════════ -->


<!-- ──────────────────────────────────────────────────────────
     SECTION HEADERS
     Use raw <h3> for major sections and <h4> for subsections.
     (Markdown ### works too, but HTML tags are the site convention.)
     ────────────────────────────────────────────────────────── -->

<!--
<h3> Project Summary </h3>

A brief overview of what this project is and why it exists. One or two paragraphs.
Use **bold** and *italic* inline, plus [links to other projects](/abLED5/) or
[external sites](https://github.com/halfsohappy).

<h3> Motivation </h3>

Goals are usually presented as a bulleted list:

* First goal or design requirement
* Second goal — add line breaks within a bullet for extra spacing: <br><br>
* Third goal with **bold emphasis** on key phrases
* Fourth goal referencing a [different project](/omnichord/)

<h3> Design </h3>

The main technical deep-dive. Typically the longest section.
Use <h4> subsections to break it up:

<h4> Hardware </h4>

Prose about the hardware design. Mention components, link datasheets, explain decisions.

<h4> Software </h4>

Software architecture, algorithms, firmware details.

<h4> Wiring </h4>

Wiring, assembly, integration notes.
-->


<!-- ──────────────────────────────────────────────────────────
     IMAGES — Option 1: Jekyll-Figure  (most popular pattern)
     Wraps an image with an optional caption. The caption goes
     as indented text on the line after {% endfigure %}.
     ────────────────────────────────────────────────────────── -->

<!--
<h3> Aesthetics </h3>

{% figure %}
<p><img src="/images/demo/demo.jpg" alt="Descriptive alt text"></p>
{% endfigure %}
	Caption text goes here, indented with a tab.
-->


<!-- ──────────────────────────────────────────────────────────
     IMAGES — Option 2: Gallery Grid
     <div class="gallery"> with a data-columns attribute.
       data-columns="1"  — single column / carousel
       data-columns="2"  — two-column grid
       data-columns="3"  — three-column grid  (most common)
       data-columns="4"  — four-column grid
     ────────────────────────────────────────────────────────── -->

<!--
<div class="gallery" data-columns="3">
	<img src="/images/demo/demo.jpg">
	<img src="/images/demo/demo.jpg">
	<img src="/images/demo/demo.jpg">
</div>
-->


<!-- ──────────────────────────────────────────────────────────
     IMAGES — Option 3: Plain Markdown Image
     Simplest option. No caption, no gallery grid.
     ────────────────────────────────────────────────────────── -->

<!--
![Alt text here](/images/demo/demo.jpg)
-->


<!-- ──────────────────────────────────────────────────────────
     IMAGES — Option 4: Kramdown Attributes
     Append {:attr} after a markdown image for inline styling.
     ────────────────────────────────────────────────────────── -->

<!--
![](/images/demo/demo.jpg){:width="100%" alt="Full-width image"}
-->


<!-- ──────────────────────────────────────────────────────────
     IMAGES — Option 5: Bootstrap-Styled HTML Image
     For precise sizing or centering using Bootstrap utilities.
     ────────────────────────────────────────────────────────── -->

<!--
<div>
<img src="/images/demo/demo.jpg" class="rounded mx-auto d-block" style="width: 300px;" alt="Centered fixed-width image">
</div>
-->


<!-- ──────────────────────────────────────────────────────────
     EMBEDDED VIDEO — YouTube
     Paste from YouTube → Share → Embed.
     ────────────────────────────────────────────────────────── -->

<!--
<h3> Demo Video </h3>

<iframe width="560" height="315" src="https://www.youtube.com/embed/VIDEO_ID_HERE"
  title="YouTube video player" frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
-->


<!-- ──────────────────────────────────────────────────────────
     EMBEDDED VIDEO — Google Drive
     Wrap in {% figure %} for optional captioning.
     ────────────────────────────────────────────────────────── -->

<!--
{% figure %}
<p>
<iframe src="https://drive.google.com/file/d/YOUR_FILE_ID/preview"
  width="640" height="360" allow="autoplay"></iframe>
</p>
{% endfigure %}
	Video caption here.
-->


<!-- ──────────────────────────────────────────────────────────
     COLLAPSIBLE CODE
     A fenced code block inside <details class="code-fold">.
     Shows as a one-line bar (title, language, line count) and
     opens to the highlighted code with a Copy button. Keep the
     blank lines around the fence. Add `open` to the <details>
     tag to start it expanded (the editor’s "Starts open" setting).
     ────────────────────────────────────────────────────────── -->

<!--
<details class="code-fold" markdown="1">
<summary>receiver.ino — what this code does</summary>

```cpp
void loop() {
  // ...
}
```

</details>
-->


<!-- ──────────────────────────────────────────────────────────
     FUTURE PLANS — Optional closing section
     ────────────────────────────────────────────────────────── -->

<!--
<h3> Future Plans </h3>

Wrap up with what's next, improvements planned, or lessons learned.
-->


<!-- ──────────────────────────────────────────────────────────
     STUB / PLACEHOLDER
     If the writeup isn't ready yet, use this instead of all
     the content sections above:

     This page isn't quite done yet -- a full writeup is coming soon!
     ────────────────────────────────────────────────────────── -->
