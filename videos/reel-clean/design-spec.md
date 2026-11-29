# Design-spec — reel-clean

Extracted from the user's own site (`pedramgholizadeh` repo, `assets/css` `--maincolor`) and
the footage's own grade (dark jacket, white tee, blue ceiling light). No invented palette.

```
ground:    transparent (footage is the stage) — scrim panels own legibility
scrim:     rgba(9,11,10,0.62) flat panel, 1px hairline rgba(255,255,255,0.16), radius 24
           (bottom cards over the white tee: rgba(9,11,10,0.72))
ink:       #FFFFFF
muted:     rgba(255,255,255,0.68)
accent:    #55E6A5            (site --maincolor; ONE accent only)
wash:      accent @ 16%       (highlight behind the winning compare row)
hairline:  rgba(255,255,255,0.16) 1px
shadow:    0 12px 48px rgba(0,0,0,0.38) on cards (separation from moving footage)
font:      Vazirmatn variable woff2 (arabic+latin+latin-ext, wght 100–900) — the site's own font
display:   800, hook 84px / section title 60–64px / hero number 132px / wordmarks latin 800
support:   600, 34–40px  ·  meta/labels 30–32px, 700, wide tracking for latin chips
radius:    24 cards · 16 pills · 999 dots
spacing:   12-unit rhythm; card padding 36–44px
material:  flat translucent panels + hairline + soft shadow; NO glassmorphism, NO gradients
motion:    calm, precise, tactile — RTL grammar (enter from right +x, exit to the left −x)
           enter expoOut 0.5s · pop spring w22 z0.82 · exit cubic-in 0.22s
           count-up expoOut, lands exactly, never overshoots
banned:    gradients, glass blur, emoji, per-letter Persian typing, invented numbers,
           captions/subtitles of any kind, >1 graphic cluster on screen at once, motion on
           a card after it lands (except its one live element: count/line/wave)
safe:      text between y 180–1460; cards x 70–950; progress hairline exempt (y 0–4)
```

Layout — as built (v3 collage, house rule from the user):

```
┌──────────────────────────────┐
│  PANEL  y 0–640  #1d1d1d     │  site ground color; every animated title/chart/
│  cards y 170–530             │  comparison lives here; nothing above y 180
├──────────────────────────────┤  ← seam = progress bar (accent, right→left, y 636)
│                              │
│  VIDEO  y 640–1920           │  master cropped 1080×1280 from y 90 (head-centred)
│  face, brand pill at y 1270  │
│                              │
└──────────────────────────────┘
```

- Panel background (v4, user-mandated) = the site's own hero stack, reproduced exactly:
  `#1d1d1d` ground + two accent glow blobs (150px circles, `blur(200px)`, top-right &
  bottom-left — the site's `body:before/after`) + the site's three.js dot-wave canvas
  (`assets/js/cdemo.js` inlined via build.mjs, patched: fixed 1080×640 size, no rAF —
  `count = t×6` driven from seek(t), `pixelRatio(2)` so sprites match the retina look)
  at 15% opacity.
- **Cards are liquid glass** (user request, overrides the old no-glass ban): translucent
  white 9–13%, `backdrop-filter blur(28px) saturate(150%)`, hairline rgba-white border,
  inset specular top rim — the site's own navbar uses backdrop blur 30px, so glass is
  on-brand. Inner chips get the lighter glass tint without nested blur.
- Instagram's top bar floats over the panel — no content above y 180 anywhere.
- The brand pill (y 1270) lives on the video zone only; the panel export crops it out.
- The graphics-panel-only export is the same overlay cropped to 1080×640.
- **Clock: the original take (143.67 s) — no speed-up** (v4). Beat times in the seek body
  stay on the old 1.2× master clock; `seek(t)` divides by `TSCALE=1.2` once. SFX cues and
  the voice source (original MP4) are on the source clock too.

One accent color; white/muted do all the other work. HD 1080-wide, 30 fps.
