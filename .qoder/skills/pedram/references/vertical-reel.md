# Type 3 — Vertical reel (1080 × 1920) over the user's own footage

A reel is not a 2:1 film rotated. The platform paints its own UI over the frame
(captions bar, like/comment rail, profile chip), the footage is a person talking
to camera, and the audio has to survive phone speakers. Three rules decide
whether the result looks professional or amateur.

## 1. Safe zones are law

On 1080 × 1920 the platform owns roughly:

| Band | Depth | Never put here |
|---|---|---|
| top | ~150 px | anything that must be read |
| bottom | ~470 px | captions, brand text, CTA |
| right rail | ~110 px | graphics that extend under the icon column |

Author inside the remainder and keep a margin of ≥ 60 px from each boundary.
Progress bars, chapter ticks and kickers go at `top: 144–168 px` — below the UI
but still in the dead air **above the subject's head**, which is the only empty
region of a talking-head frame.

## 2. Reframe the footage — never push the captions down

The instinct when captions collide with a face is to slide them into the bottom
band. That is exactly where the platform writes its own caption overlay, and the
text ends up half-illegible twice over.

Fix the collision by scaling the shot instead:

```css
#cam { transform: scale(1.12) translateY(-3.4%); transform-origin: 50% 100%; }
```

Bottom origin + a small negative shift keeps the chin and eyes in the upper two
thirds and buys a clean band of chest/background under the face for type. Then
settle the captions there:

```css
.cap { position: absolute; inset-inline: 0; bottom: 470px; padding-inline: 70px;
       text-align: center; }
.cap-line { display: block; width: fit-content; margin-inline: auto; padding: 0;
            font-size: 62px; font-weight: 800; line-height: 1.32;
            text-shadow: 0 1px 2px rgba(0,0,0,.95), 0 3px 12px rgba(0,0,0,.85),
                         0 0 34px rgba(0,0,0,.6); }
```

No box behind the text on footage. A rounded panel over a person's neck is the
single most visible tell of a machine-made reel: use weight, a scrim gradient
(`bottom: 0; height: 780px`, transparent → 0.86 black) and layered shadows.
Card graphics keep a panel — but in the top band, where nothing else lives.

`HM.cameraDrift` forces `transform-origin: 50% 50%` on its target, which silently
undoes the bottom origin. Drift a **wrapper** (`#cam-stage`) and keep the origin
correction on the inner `#cam`.

## 3. Sound design is measured, not assumed

A bed and a dozen SFX that sit 30 dB under the voice are not "subtle", they are
absent. Before rendering, measure: take an RMS sample of the delivered mix at a
hit window and compare with the voice alone. A design is audible when the hits
add **+6 dB or more** over the voice at their own timestamps.

Build the whole track offline, once, as a single WAV and mount it as one clip:

```html
<audio id="mix" class="clip" data-start="0" data-duration="122.8" data-volume="1"
       data-track-index="40" data-has-audio="true" src="assets/audio/full_mix.wav">
</audio>
```

and mute the `<video>`. Seventeen per-clip `<audio>` elements make the track list
unreadable to `check` and make ducking impossible.

The graph that produced a broadcast-legal result (static gains, not a limiter
pumping):

1. `ebur128` each source once → a `LEVEL` table of measured LUFS.
2. Per event `volume = 10**((target - measured)/20)`, `adelay=ms|ms`; the target
   is a **level above the voice** for hits, not a level below it.
3. Music: `volume=0.34` plus `afade in`/`afade out`.
4. `amix=inputs=N:normalize=0` — `normalize` must be 0 or amix divides by the
   input count and everything disappears.
5. `sidechaincompress` for the ducked bed, then a second `amix` for the voice.
6. Two-pass loudness: measure the mix with `ebur128`, apply the correction as one
   static `volume` gain, finish with `alimiter=limit=0.89` → ≈ −14 LUFS.

Two traps that cost hours:
- `sidechaincompress` truncates to the shorter input — `apad=pad_dur=6` the
  sidechain copy and force the end with `-t <duration>`, or the last beats and
  the whole end card go silent.
- `ebur128` prints per-frame `I: … LUFS` progress lines *and* a `Summary` block;
  parse `Input Integrated:` or you read the first progress line and "measure"
  −70 LUFS.

## 4. Rhythm: the frame must show it

Cut on the same beat array the SFX use. A punch that the eye cannot see is a
sound effect in a still image:

```js
const BEATS   = [0.05, 3.05, 24.5, 24.9 /* … */];
const STRONG  = new Set([0.05, 24.9 /* … */]);
// per beat: wrapper scale 1 → 1.075 (strong) / 1.04 → 1, 0.18 s
//           flash opacity 0 → 0.5 → 0 over a screen-blended radial mint wash
//           a chapter tick in the top progress bar, scaleY + mint
```

`transform-origin: 50% 78%` on the punch layer keeps the push-in centred on the
face rather than the frame.

## 5. QA

- `snapshot --at` one frame **just after every scene lands** — the end card is
  where dead frames hide. Snapshot at `start + 0.6 s` of the last scene, not at
  its first frame, and require the name, rule and URL to all be legible.
- Review the generated `contact-sheet.jpg` as a grid: a caption overlapping the
  mouth, a panel on the neck, or a graphic inside the right rail is instantly
  obvious at four-up and impossible to see in a single frame.
- `check --json` must be 0 errors. `text_below_floor` warnings are real: a 26 px
  kicker is unreadable on a phone.
- `render` through `cool-run`, then probe `r_frame_rate` (must be 30/1 CFR) and
  `format.size` (≤ 200 MB).
