---
name: Tylan Tour Ltd
description: A calm, light-blue ride-and-trip booking page for a Kigali transport and tour company. One form, one message, sent on WhatsApp.
colors:
  ink: "#0a3550"
  ink-soft: "#4a6679"
  blue: "#0a72c2"
  blue-hover: "#0860a5"
  blue-tint: "#e1f0fb"
  sky: "#eaf5fd"
  sky-deep: "#cfe6f7"
  paper: "#ffffff"
  soft: "#f4f8fb"
  line: "#d9e4ec"
  on-ink-muted: "#c3d6e4"
  placeholder: "#4f6a7d"
typography:
  display:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.4rem, 5.2vw, 4.1rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  button:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.02rem"
    fontWeight: 700
    lineHeight: 1.2
    fontFeature: "\"tnum\" 1"
  label:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  focus: "6px"
  icon: "14px"
  md: "18px"
  lg: "28px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "clamp(28px, 4vw, 44px)"
  section: "clamp(56px, 8vw, 96px)"
  gutter: "clamp(16px, 4vw, 48px)"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "54px"
  button-primary-hover:
    backgroundColor: "{colors.blue-hover}"
  button-on-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
    height: "54px"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "9px 16px"
  button-outline-hover:
    textColor: "{colors.blue}"
  trip-form:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "10px 10px 14px"
  trip-tab:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "9px 18px"
  trip-tab-active:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  trip-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
    height: "68px"
  trip-field-focus:
    backgroundColor: "{colors.sky}"
  trip-send:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    padding: "0 24px"
    width: "210px"
  nav-link:
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  nav-link-hover:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
  service-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "12px 18px"
    height: "72px"
  service-row-hover:
    backgroundColor: "{colors.sky}"
  service-icon:
    backgroundColor: "{colors.blue-tint}"
    textColor: "{colors.blue}"
    rounded: "{rounded.icon}"
    size: "44px"
  car-tile:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "22px 20px 18px"
  chip:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  contact-card:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.lg}"
    padding: "clamp(32px, 5vw, 56px)"
---

# Design System: Tylan Tour Ltd

## Overview

**Creative North Star: "The Calm Booking Desk"**

The page behaves like a good booking app in the BlaBlaCar register: light, airy, blue, and quietly competent. The visitor's job (say where and when, then send it) sits in the first viewport as a working white form, not as a poster. Everything after it is a calm, scannable list of what the company really offers: services as tappable rows, the fleet as text tiles, places as captioned photos, and one dark ink card where the phone numbers live.

Density is generous. Sections breathe on a fluid 56 to 96px rhythm, grounds alternate between white, a near-white cool grey and a pale sky blue, and a single clear action blue marks every place a tap leads to WhatsApp or a call. There is no texture, no ornament, and no shouting. Confidence comes from familiar conventions done carefully: pill buttons, segmented tabs, soft two-layer shadows, 1.75-stroke line icons, and Figtree set heavy for headings and plain for reading.

The owner rejected an earlier "departure board" direction (dark navy board, yellow flaps, stamp red). Nothing from that world carries over: no dark page grounds, no yellow, no board or ticket metaphors.

**Key Characteristics:**
- Light grounds only: white, cool soft grey and pale sky bands; one ink card at the foot.
- One action blue for everything tappable; deep blue-navy ink for text.
- Soft rounded geometry: pills for actions, 18px and 28px containers.
- Figtree in one family, 400 to 800, sentence case throughout.
- Two soft blue-tinted shadows, the stronger reserved for the trip form.
- Quiet 200ms ease-out state changes, nothing that moves on its own.

## Colors

A cool, single-hue palette: everything is a shade of the same calm blue (hue about 240), from near-white sky to deep navy ink, with one saturated action blue.

### Primary
- **Action Blue** (#0a72c2): every primary action (the trip form's "Send on WhatsApp", the WhatsApp contact button, the mobile dock's WhatsApp button), the brand mark tile, text links such as "Ask for this car", the global focus outline, and the strokes of service, step and reason icons. White text on it passes AA (5.0:1).
- **Pressed Blue** (#0860a5): hover state of every Action Blue fill. Never used at rest.
- **Blue Tint** (#e1f0fb): the soft disc or tile behind a blue line icon (service icons, "how it works" step icons). It only ever holds an icon.

### Neutral
- **Harbour Ink** (#0a3550): all headings and body text, the skip link, and the background of the contact card, the page's one dark surface. 12.8:1 on white.
- **Slate Mist** (#4a6679): secondary text: ledes, section notes, field labels, inactive tabs, nav links at rest, car makes, fine print, idle icons. Passes AA on every light ground (5.5:1 or better).
- **Paper** (#ffffff): the default page ground, the trip form, service lists, car tiles, active tab, and text on blue or ink.
- **Morning Soft** (#f4f8fb): the services band ground, the tab track, chips, nav hover and field hover.
- **Sky** (#eaf5fd): the hero band, the places band, focused trip fields and service row hover.
- **Deep Sky** (#cfe6f7): text selection, car tile hover border, and the placeholder behind loading place photos.
- **Hairline** (#d9e4ec): every divider and outline: the top bar's bottom border, trip field seams, service row separators, car tile outlines, the outline call button.
- **Ink Mist** (#c3d6e4): muted text on the ink contact card (body copy, email link at rest).
- **Placeholder Slate** (#4f6a7d): placeholder and empty-value text inside trip fields.

### Named Rules
**The One Action Blue Rule.** Action Blue means "tap this" or "this is something we do". Text is never blue unless it is a link, and no second accent hue exists. If a new surface wants a highlight, it uses Sky or Blue Tint, not a new color.

**The Light Ground Rule.** Page bands alternate Paper, Morning Soft and Sky. The only dark surface is the Harbour Ink contact card, inset within the page width with 28px corners; never a full-bleed dark section.

## Typography

**Display Font:** Figtree (with system-ui, -apple-system, Segoe UI, sans-serif)
**Body Font:** Figtree (same stack)

**Character:** One friendly geometric sans in its full weight range. Headings go heavy (800) and tight (negative tracking), reading text stays at 400 with an open 1.55 line height, and UI text sits at 600 to 700. It reads like a well-made booking app, not a magazine.

### Hierarchy
- **Display** (800, clamp(2.4rem, 5.2vw, 4.1rem), 1.04, -0.03em, balanced wrap): the hero headline only, the owner's tagline "Travel • Drive • Stay with Confidence". Drops to clamp(2.05rem, 9vw, 2.5rem) under 640px.
- **Headline** (800, clamp(1.9rem, 3.6vw, 2.75rem), 1.1, -0.02em, balanced wrap): section headings. The contact card title is a close sibling (800, clamp(2rem, 4vw, 3rem), 1.08).
- **Title** (700, 1.25rem, 1.25, -0.01em): group headings ("Need a car or driver", "Plan a trip"), step titles (1.2rem). Car model names step up to 800 at 1.35rem.
- **Lede** (400, 1.15rem, 1.55, max 46ch): the hero introduction, in Slate Mist.
- **Body** (400, 1.0625rem, 1.55): running text. Section notes cap at 48ch, step copy at 30ch, contact copy at 44ch.
- **Button** (700, about 1rem, tabular figures): buttons, tabs, nav links (600), trip field values (700, 1.02rem).
- **Label** (600, 0.8 to 0.88rem): trip field labels (0.8rem), car makes, chips, photo captions, fine print (0.9rem, 400).

### Named Rules
**The Sentence Case Rule.** Every label, tab, button and heading is in sentence case at normal tracking. No uppercase, no letter-spaced small caps, no kicker lines above headings.

**The Tabular Phone Rule.** Phone numbers, dates and seat counts use tabular figures so they read as checkable facts.

## Layout

A single centered column: content maxes at 1200px plus fluid gutters of clamp(16px, 4vw, 48px). Sections stack as full-width color bands with vertical padding of clamp(56px, 8vw, 96px); headings sit clamp(24px, 3vw, 36px) above their content, and lists of equals open clamp(28px, 4vw, 44px) below their heading. The common gap between tiles is 16px.

The hero is a two-column grid (copy 1.05fr, photo 1fr) on a Sky band that ends at 74% of the hero's height, so the full-width white trip form straddles the boundary from sky into paper. Under 900px the photo is dropped and the copy runs alone; under 640px the band ends at 82% and the form stays inside the first viewport.

Section headers that carry a note use a split row: heading left, a 48ch note right, wrapping on narrow screens. Grids: services in two columns, fleet in five tiles, places as one tall photo beside two stacked ones, reasons in four centered columns.

Breakpoints: 1100px (trip fields wrap to three columns, fleet to three), 900px (nav hidden, hero, services and contact go single-column, reasons to two), 640px (fields in two columns with the send button full width, fleet becomes a horizontal snap-scroller at 72% tile width, places stack, and a fixed bottom dock with WhatsApp and Call appears).

## Elevation & Depth

A hybrid: mostly flat tonal bands and hairline outlines, with soft, blue-tinted, two-layer shadows that lift only what floats. Shadows are always tinted with Harbour Ink, never neutral black, and always pair a tight contact shadow with a wide, negative-spread ambient one.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 1px 2px rgb(10 53 80 / 0.06), 0 14px 36px -14px rgb(10 53 80 / 0.22)`): the hero photo, and car tiles on hover.
- **Float** (`box-shadow: 0 2px 4px rgb(10 53 80 / 0.05), 0 28px 60px -24px rgb(10 53 80 / 0.32)`): the trip form only.
- **Rest** (`box-shadow: 0 1px 2px rgb(10 53 80 / 0.06)`): service lists sitting on the Morning Soft band.
- **Thumb** (`box-shadow: 0 1px 3px rgb(10 53 80 / 0.14)`): the active segment of the trip tabs.
- **Caption** (`box-shadow: 0 6px 18px -8px rgb(10 53 80 / 0.4)`): white caption plates on place photos.
- **Dock** (`box-shadow: 0 -8px 24px -12px rgb(10 53 80 / 0.25)`): the mobile bottom dock.

### Named Rules
**The One Float Rule.** The Float shadow belongs to the trip form, the page's most important object. Nothing else gets it.

## Shapes

Soft and rounded throughout. Containers use two radii: 18px for lists, tiles, trip field frames and secondary photos, and 28px for the hero photo, the trip form and the contact card (the trip form drops to 22px on phones). Icon tiles use 14px (the brand mark 11px), step icons are full circles, and every standalone action, tab, nav link, chip and caption pill is fully rounded (999px). Borders are 1.5px Hairline on interactive outlines and 1px Hairline for dividers. Photos are always clipped to their container's radius and cover-fit.

**The Pill-for-Action Rule.** If it is a standalone thing you tap, it is a pill. The only square-edged action is the trip form's send button, which is a cell of the form's 18px field frame.

## Components

### Buttons
Familiar, soft and confident: full pills at a comfortable 54px touch height.
- **Shape:** fully rounded (999px).
- **Primary:** Action Blue fill, white 700 text, 12px 22px padding, 54px minimum height, a leading 1.3em icon, 10px gap.
- **On ink (secondary):** transparent on the contact card with a 1.5px white-at-28% outline and white text; the outline turns solid white on hover.
- **Outline (top bar call):** 1.5px Hairline outline, ink text, 9px 16px padding; outline and text turn Action Blue on hover.
- **Hover / Focus:** background, border and color ease over 200ms. Focus is a 3px Action Blue outline at 3px offset, white on the ink card.

### Trip Form (signature component)
The hero's working booking form, which writes the WhatsApp message live as the visitor types.
- **Frame:** Paper, 28px radius, Float shadow, 10px inner padding.
- **Tabs:** a segmented pill track on Morning Soft holding "A car or driver" and "Plan a trip"; the pressed tab becomes a white pill with ink text and a Thumb shadow.
- **Fields:** a single 1.5px Hairline frame at 18px radius, divided into cells by Hairline seams: service select, from, to, date, people. Each cell is 68px tall, with a 22px Slate Mist line icon, a 0.8rem 600 label and a 1.02rem 700 value. Cells turn Morning Soft on hover and Sky while focused; the field itself shows no outline.
- **Send:** the frame's last cell, solid Action Blue with white 700 text and the WhatsApp glyph, 210px minimum width; Pressed Blue on hover; focus ring in ink, inset.
- **Preview line:** below the frame, "Your message" in ink 700 followed by the composed message in Slate Mist, one ellipsized line (two lines on phones), announced politely to assistive tech.

### Service Rows
- **Style:** a white list at 18px radius with the Rest shadow, rows separated by 1px Hairline. Each row is a 72px link: a 44px Blue Tint icon tile, the name (700) over a one-line detail (Slate Mist), and a trailing chevron.
- **State:** the row turns Sky on hover and the chevron turns Action Blue and slides 3px right. Every row opens WhatsApp with a prefilled message.

### Cards / Containers
- **Car tile:** Paper with a 1.5px Hairline outline, 18px radius, 22px 20px 18px padding. Make in 600 Slate Mist, model in 800, chips for type and seats, a one-line use, and an Action Blue "Ask for this car" link. On hover the outline turns Deep Sky and the Lift shadow appears.
- **Contact card:** Harbour Ink, 28px radius, fluid 32 to 56px padding, two columns (copy, stacked actions), white headline and Ink Mist copy.
- **Place photo:** 18px radius, cover-fit, with a white caption plate (14px radius, Caption shadow) holding a 800 place name over a Slate Mist line.

### Chips
- **Style:** Morning Soft fill, ink 600 text at 0.84rem, 3px 10px padding, full pill, optional 1.05em leading icon. Static facts only, never interactive.

### Navigation
- **Top bar:** sticky, white at 94% opacity with a 1px Hairline bottom border, 68px tall (60px on phones). Brand mark (36px Action Blue tile, white route icon) plus "Tylan Tour" in 800 with "Ltd" in 600 Slate Mist.
- **Links:** 600 Slate Mist pills, 8px 14px; Morning Soft fill and ink text on hover. Hidden under 900px.
- **Mobile dock:** under 640px a fixed bottom bar (white at 96%, Hairline top border, Dock shadow) holds a wide Action Blue WhatsApp pill and an outline Call pill, both 52px tall.

### Icons
Line icons drawn on a 24px grid with a 1.75 stroke, round caps and joins, in currentColor. The WhatsApp mark is the one filled glyph. Sizes: 1.3em inline, 1.05em small, 22px in fields, 30px for reasons, 56px discs for steps.

## Do's and Don'ts

### Do:
- **Do** keep every page ground light: Paper, Morning Soft (#f4f8fb) or Sky (#eaf5fd), with Harbour Ink (#0a3550) reserved for the single inset contact card.
- **Do** use Action Blue (#0a72c2) for every WhatsApp or call action and Pressed Blue (#0860a5) for its hover.
- **Do** make standalone actions 999px pills at least 52px tall on touch layouts.
- **Do** use the two container radii, 18px and 28px, and the ink-tinted two-layer shadows from the Elevation section.
- **Do** animate only background, color, border and shadow over 200ms with cubic-bezier(0.22, 1, 0.36, 1), and drop all transitions under prefers-reduced-motion.
- **Do** draw new icons as 1.75-stroke line icons on a 24px grid.
- **Do** label example photos as examples in their captions.

### Don't:
- **Don't** bring back the departure-board world: no dark page grounds, no yellow, no flap, ticket or stamp devices.
- **Don't** add a second accent hue; highlights come from Sky or Blue Tint.
- **Don't** set labels or headings in uppercase or wide tracking, and don't add kicker lines above headings.
- **Don't** use neutral black shadows, hard offset shadows, or the Float shadow on anything but the trip form.
- **Don't** add texture, gradients beyond the hero's flat two-tone band, or decorative motion.
