# AI Agentic Video Studio — publishing handoff

> This document is a handoff for another agent. It contains **everything already
> done** in the current work session and **everything still to do**, with exact
> paths, commands, decisions and acceptance criteria. Nothing here needs to be
> re-litigated — decisions are recorded with their reasons.
>
> (Written in English on purpose: every remaining deliverable is English.)

---

## 0. The two repositories — do not confuse them

| Path | What it is | Git state |
|---|---|---|
| `/Users/pedram/Developer/pedramgholizadeh` | The owner's private working repo: skills (`.qoder/skills/pedram`, `cool-render`, `video-production`), `tools/video-studio/`, `videos/`. **This is the session cwd.** | a git repo, branch `Main` |
| `/Users/pedram/Developer/ai-agentic-video-studio` | **The standalone project to publish.** A full copy of the studio, repaired to run anywhere. | **NOT a git repo yet** — no `.git`, no remote |

All work described below happened in `/Users/pedram/Developer/ai-agentic-video-studio`.
The target remote is `https://github.com/pedramgholizadeh/ai-agentic-video-studio.git`.

---

## 1. The goal (verbatim from the owner)

1. «این پروژه تحت وب رو ازت میخوام روی این ریپازیتوری پوش کنی:
   `https://github.com/pedramgholizadeh/ai-agentic-video-studio.git`»
2. «میخوام بقیه کاربرا هم بتونن ویدیوهاشونو ادیت کنن یا مشارکت کنن.» → it must be
   genuinely usable and contributable by strangers: no personal paths, no private
   skill names, no licensed binaries, working setup from a clean clone.
3. «پس یه `readme.md` حرفه‌ای میخوام بنویسی به زبان انگلیسی حرفه‌ای.»
4. «و همچنین نسخه تحت وب رو روی گیت هاب پیجز اجرایی کنی.» → the panel must be
   *hosted* on GitHub Pages.

Two clarifying decisions already made by the owner (do not ask again):

- **Panel language → bilingual فارسی + English with automatic locale detection.**
  The *video output* stays Persian and RTL in every locale — only the interface
  is translated.
- **Licence → MIT + a `NOTICE` file for third-party assets.**

---

## 2. Standing constraints (always in force)

- **`«حذف کن» means delete completely** — no shims, no `_unused`, no
  `// removed` comments. **`«فقط وب»`** = anything else is out of scope.
- **No external runtime dependencies.** `package.json` has zero `dependencies`;
  HyperFrames is used through `npx --yes hyperframes@<version>`.
- **Every media job runs at ≤ 50 % CPU regardless of duration, output ≤ 200 MB,
  30 fps CFR**, through the `cool-render` wrapper (`tools/cool-render/cool-run`
  in this repo). Worker count comes from `node cli.mjs power <pct>` and is
  **never `auto`**. Slow is the requirement, not the risk.
- **Facts are sacred**: on-screen copy comes from the SRT or from the user. The
  engine never invents a number, claim or name.
- **Publishing must not leak anything personal**: no `/Users/pedram/...`, no
  owner name or brand, no Mixkit/GSAP binaries committed.
- Work to the final output without pausing to ask.

---

## 3. What the studio is (needed to write the README)

A local web app (`server.mjs` + a static panel in `ui/`) that turns *a video*
into a finished motion deliverable. Three output types:

| Type | Output | How |
|---|---|---|
| **Motion overlay** (default) | transparent **WebM VP9 + alpha** layer, collaged *over the user's own footage* | liquid-glass cards, Material icons, typing, counters, sound-wave, transitions on the beat |
| **Standalone motion film** | MP4 | same beat engine, opaque background |
| **Caption film** | MP4 | the SRT-driven subtitle pipeline |

Pipeline stages (motion): `prepare → transcribe → reference → direction →
beats → sfx → scaffold → check → stills → render → composite → fit → verify`.

Key ideas worth documenting:

- **The SRT is the source of truth.** Timing, card text, scene rhythm and length
  all come from it; a reference video can teach *style* (card cadence, motion
  energy, framing) which the beat engine then reproduces — no frame is copied.
- **Sound design is measured, not guessed.** Each one-shot's accent (loudest
  60 ms window) is measured so a cue scheduled on a beat is delayed by
  `beat − accent`; gains come from measured loudness; after the mix an audit
  re-measures the *lift in dB* each cue adds to the bed and raises buried cues,
  then re-renders. `beats.json`, `sound.json`, `style.json` and `sfx.wav` are
  downloadable artifacts of every job.
- **An agent can be the engine.** `engine.mode = "agent"` queues the job and
  writes `HANDOFF.md` (now fully in English) — any code agent opened on the repo
  claims it with `node cli.mjs next` and drives `log.txt` / `progress.json` back,
  so the browser bar stays live.
- **HyperFrames is the renderer** (`npx --yes hyperframes@0.9.8`), compositions
  are authored in HTML, motion is deterministic GSAP driven by
  `assets/*/hypermotion.js`.

### WebM alpha rules (these cost hours; they belong in the README)

1. `ffprobe` **always reports `yuv420p` for VP9 with alpha** — that is not a
   failure. The criterion is the container tag **`ALPHA_MODE=1`**
   (`node scripts/motion.mjs inspect --file <layer>` prints `hasAlpha`).
2. When compositing by hand, **put `-c:v libvpx-vp9` *before* the layer's `-i`**;
   ffmpeg's native vp9 decoder silently discards the alpha plane and the layer
   drops black over the video.
3. **Never pass `--max-bitrate` to a WebM render** — it is MP4-only and breaks
   the VP9/alpha mux.
4. **Never run `fit-size` on an alpha layer** — its only encoder is libx264 /
   `yuv420p`, which flattens the alpha. To shrink: `node scripts/motion.mjs slim
   --file <layer> --out <layer> --crf 30` (repeat with a higher CRF if needed).

---

## 4. Everything already done (verified)

### 4.1 Repo made portable

- **`lib/paths.mjs`** is the single source of every absolute location:
  `STUDIO_ROOT`, `CLI`, `MOTION_SCRIPT`, `TEMPLATE_DIR`, `OVERLAY_TEMPLATE_DIR`,
  `engine/{srt,fetch-icons,measure-onsets}.mjs`, `SFX_DIR`, `SFX_INDEX`,
  `MOTION_TEMPLATE`, `ICON_MODULE`, `WORKSPACE` (overridable with
  `VIDEO_STUDIO_HOME`) → `JOBS_ROOT` / `CONFIG_DIR` / `CONFIG_FILE`,
  `COOL_RUN` (searches `process.env.COOL_RUN` → `tools/cool-render/cool-run` →
  `~/.qoder/skills/cool-render/scripts/cool-run`), `FIT_SIZE`,
  `HYPERFRAMES_VERSION`, `npxHyperframes()`, `jobDir()`, `missingKit()`.
  The old `REPO_ROOT` (which pointed at the *owner's* monorepo) is gone.
- **`tools/cool-render/{cool-run,fit-size}`** vendored into the repo, so a
  stranger gets the power limits without Qoder.
- Stale `node tools/video-studio/…` doc paths fixed in `cli.mjs` and
  `scripts/motion.mjs` (now `node cli.mjs …`).

### 4.2 Kit is built, never shipped

- **`scripts/build-sfx.mjs` (new)** synthesises all **33** kit one-shots
  (`category/name`) with ffmpeg from lavfi sources — pink/brown noise chirps,
  decaying sines, click trains, `aecho`, `tremolo`, `vibrato`, `afade`. Each is
  peak-measured (`astats` — note: **ffmpeg prints stats on stderr**) and scaled
  to a −6 dBFS peak before MP3 encoding; a recipe that produces silence throws.
  Flags `--force`, `--dry-run`, `--role`. It finishes by rebuilding the index.
  **No Mixkit files anywhere** — the old harvested kit was removed because its
  licence was untraceable.
- **`scripts/vendor.mjs` (new)** fetches **GSAP 3.15.1** (jsDelivr → unpkg →
  curl/wget fallback, because Node `fetch` hit `UND_ERR_CONNECT_TIMEOUT` where
  curl succeeded) into the three `assets/vendor/gsap.min.js` locations, **enforces
  a pinned SHA-256 (`3d1bea…190c1b`) before writing**, and prints the
  standard-licence reminder. GSAP is *not* redistributable → gitignored.
- **`scripts/doctor.mjs` (new)** prints a required/optional/info table
  (node, ffmpeg/ffprobe, free disk via `fs.statfsSync`, kit presence, cool-run,
  HyperFrames) and exits 1 when something required is missing.
- **`lib/sfx.mjs`** — provenance comment added; short clips have `lufs: null`
  (R128 cannot gate < ~400 ms) so gain now falls back to
  `(accentDb − 6)`; **the index no longer stores an absolute path** (`abs`
  removed, legacy `abs` deleted when a cached row is reused) — verified: index
  rebuilt, 33 files, 0 occurrences of `abs`.

### 4.3 Bilingual panel (fa + en, auto-detected)

- **`scripts/extract-i18n.mjs` (new)** inventories every Persian string a user
  can see, from `ui/index.html`, `ui/app.js`, `ui/engine.js`, `server.mjs`,
  `cli.mjs`, every `lib/*.mjs` and `scripts/*.mjs`, with comments stripped first.
  Data tables that are *not* interface text (`lib/beats.mjs`, `lib/icons.mjs`,
  `engine/*.mjs`, the i18n scripts themselves) are excluded so their regex
  ranges (`[؀-ۿ]`) are not mistaken for copy. Default mode writes
  `workspace/i18n-phrases.json`; `--coverage` reports every phrase not covered
  by the dictionaries (and writes `i18n-missing.json` / `i18n-missing-words.json`).
- **Dictionaries**: `ui/i18n.en.json` (608 whole-string entries),
  `ui/i18n.words.json` (175, for interpolated text like `«12 s, energy 60 %»`),
  `ui/i18n.connectors.json` (54 function words, applied only after a strong term
  matched).
- **`scripts/build-i18n.mjs` (new)** generates **`ui/i18n.js`** (committed, so a
  clone needs no build step) from `scripts/i18n-template.js` + the three
  dictionaries; it refuses an empty dictionary, duplicate keys after
  normalisation, and any value that still contains Persian.
- **Runtime matching order**: exact phrase → strong word → weak connector.
  TreeWalker + MutationObserver with a `writing` re-entrancy guard; Persian
  digits are converted to Latin. **Never touched**: `input`/`textarea` values,
  anything under `[data-no-i18n]` (the beat preview shows real card text) and
  code blocks. Locale from `localStorage` (`studio.lang`) then
  `navigator.language`; sets `dir` and `lang` on `<html>` so the whole layout
  mirrors (the panel is built on CSS logical properties).
- **UI**: `<button id="langBtn">English</button>` in the header of
  `ui/index.html`, `<script src="i18n.js">` before the app scripts, and two
  locale overrides at the end of `ui/app.css`
  (`html[lang='en'] .log .msg { direction: ltr }`, same for `.cpu-read`).
- Last measured coverage before this session's edits: **493 phrases, 0 gaps**.
  **The new strings added in §4.4–§4.6 are NOT yet in the dictionaries** — see
  task #1.

### 4.4 Pages ↔ local engine bridge (the security model)

- **`lib/cors.mjs` (new)**: `MARKER = 'x-video-studio'`, `MARKER_VALUE = '1'`,
  `parseAllowed()`, `allowsOrigin()` (`pages` → any
  `^https://<name>.github.io$` or `.github.com`), `corsHeaders()`,
  `isMutating()`, `hasMarker()`, `isSelf()`.
  Two-step opt-in, deliberately: the engine answers another website **only** if
  started with `--allow-origin`, **and** every cross-origin write must carry the
  marker header (which forces a preflight a random webpage cannot pass).
- **`server.mjs`**: imports the above, computes
  `const ALLOWED = parseAllowed(arg('allow-origin', readConfig().allowOrigin || ''))`,
  logs `cors: allowing …`, calls `guardApi(req, res)` at the top of the `/api`
  branch and defines it just before `http.createServer`:
  - no `Origin`, **or** `isSelf(origin, req.headers.host)` → pass through
    (a browser *does* send `Origin` on same-origin writes; policing that would
    lock the local panel out of its own API);
  - unknown origin → `403 origin not allowed: … — start the engine with
    --allow-origin`;
  - allowed origin → CORS headers on every response (both `setHeader` and a
    wrapped `writeHead`, so SSE and file routes carry them too), `OPTIONS` → 204
    with `Access-Control-Allow-Private-Network: true` when Chrome asks (a public
    https page reaching loopback), and unmarked cross-origin writes → 403.
- **Verified with curl** (all still true at the time of writing):

  | request | result |
  |---|---|
  | no `--allow-origin`, `Origin: https://evil.example` GET | 403 + explanation |
  | no `--allow-origin`, same-origin `Origin: http://127.0.0.1:8801` POST | **200** |
  | `Origin: http://localhost:8801` (alias of the same port) POST | **200** |
  | `Origin: http://127.0.0.1:1234` (port mismatch) POST | 403 |
  | `--allow-origin pages`, `Origin: https://pedramgholizadeh.github.io` GET | 200 + ACAO/methods/headers/max-age/Vary |
  | `OPTIONS` with `Access-Control-Request-Method: POST` | 204 + the same headers |
  | cross-origin POST **without** marker | 403 `cross-origin writes need the x-video-studio: 1 header` |
  | cross-origin POST **with** marker | reaches the real handler (returned the expected «a source is required» error) |
  | `isSelf()` unit table (10 cases incl. `[::1]`, port mismatch, garbage) | all as expected |

### 4.5 Hosted panel client

- **`ui/engine.js` (new)** — decides *which machine builds the video*. Same-origin
  when served by the engine (loopback hostnames or `file:`); otherwise every call
  is re-pointed at `http://127.0.0.1:<port>` (port persisted in
  `localStorage['studio.engine.port']`, default 8790). Exposes
  `window.ENGINE = { hosted, port(), origin(), url(p), headers(method), probe(), show(), hide() }`.
  `probe()` is a cached-busting `GET /api/config`.
  It also owns the offline banner: `#engineRetry` re-probes, can change the port,
  and on success fires a `studio:engine-up` event.
- **`ui/index.html`** — a new `<section class="engine-off" id="engineOff" hidden>`
  right after `</header>`: heading, lede, a `data-no-i18n` code block with the
  exact command
  (`cd ai-agentic-video-studio` / `npm start -- --allow-origin pages`), an
  explanation of the opt-in flag, a port field + retry button + status span, and
  a fallback note pointing at `http://127.0.0.1:8790`. Script order is now
  `i18n.js → engine.js → app.js`.
- **`ui/app.css`** — new «موتور دور» block before the language block:
  `.engine-off` (720 px measure, same type scale as a wizard panel), its `pre`
  (LTR, `--well`, mono), `.why`, `.engine-row` (flex, 44 px controls),
  `.engine-state.bad/.muted`.
- **`ui/app.js`** — `api()` now fetches `ENGINE.url(path)` and merges
  `ENGINE.headers(opts.method)`; `uploadFile()`'s XHR sets the marker headers;
  `listen()`'s `EventSource` uses `ENGINE.url`; `showStills`, `showResult`
  (`/media`, `/download`), `showMotionOut` (`/preview` and the artifact links —
  now also `target="_blank" rel="noopener"`, because `download` is ignored
  cross-origin) all route through `ENGINE.url`. `boot()` first
  `await ENGINE.probe()` and, when it fails, calls `ENGINE.show()` and returns —
  so a hosted panel with no engine says so once instead of erroring on every call.
  A `studio:engine-up` listener re-boots.

### 4.6 Made contributable by strangers (de-branding)

- **`lib/agent.mjs`** — `HANDOFF.md` rewritten entirely in English (the video it
  asks for stays Persian/RTL); all paths come from `lib/paths.mjs`
  (`CLI`, `MOTION_SCRIPT`, `COOL_RUN`, `SRT_TOOL`, `TEMPLATE_DIR`); the WebM
  rules of §3 are in the handoff verbatim. Its opening line no longer names the
  owner's private skills — it now tells the agent to read `README.md` and
  `node <MOTION_SCRIPT> --help` and keep the power limits.
- **Engine mode renamed `qoder` → `agent`** everywhere
  (`lib/config.mjs` incl. `DEFAULTS.engine`, `lib/jobs.mjs`, `lib/runner.mjs`,
  `server.mjs`, `ui/app.js`); labels are now generic
  («خودم (عامل هوشمند)», «کارگردانی: عامل هوشمند روی ورقهٔ بیت»), the mode note
  explains `HANDOFF.md` + any CLI, and the queue note / `wake` string tell the
  user to ask *their* agent for «صف استودیو را بگیر» or run `node cli.mjs next`.
- **Template branding neutralised**: title `Untitled — 2:1 film`, package names
  `studio-2x1-video` / `studio-overlay-2x1`, hypermotion header now says "the
  studio's HyperFrames films". (`lib/compose.mjs`, `ui/app.js` text defaults,
  `lib/ratios.mjs` and `templates/video-2x1/brief.md` were already neutralised.)
- **`package.json` (new)** — zero dependencies, `"type": "module"`, `engines.node
  >= 20`, scripts: `start` (node server.mjs), `doctor`, `setup`
  (`build-sfx && vendor`), `sfx`, `vendor`, `motion`, `i18n` (build-i18n),
  `i18n:extract`, `i18n:check`.
- **`.gitignore` (new)** — `workspace/`, `assets/sfx/`, `assets/sfx-index.json`,
  `**/assets/vendor/gsap.min.js`, `node_modules/`, `.DS_Store`, `Thumbs.db`.
- `node --check` passes for `server.mjs`, `cli.mjs`, `lib/*.mjs`, `scripts/*.mjs`,
  `ui/app.js`, `ui/engine.js`.

---

## 5. Repo layout (for the README)

```
server.mjs            the engine: static panel + /api + SSE job stream
cli.mjs               the agent's side of the queue contract
package.json          no runtime dependencies
lib/                  paths · config · jobs · runner · plan · compose · beats ·
                      motion-project · reference · sfx · ratios · cors · cool ·
                      http · ffmpeg
engine/               srt.mjs (parse/plan/build) · fetch-icons.mjs · measure-onsets.mjs
scripts/              motion.mjs · build-sfx.mjs · vendor.mjs · doctor.mjs ·
                      extract-i18n.mjs · build-i18n.mjs · i18n-template.js
ui/                   index.html · app.js · app.css · engine.js · i18n.js ·
                      i18n.*.json · assets/fonts (Vazirmatn woff2, OFL)
templates/            video-2x1/ · overlay-2x1/  (starter HyperFrames projects)
assets/               sfx/ + sfx-index.json (generated) · overlay-template/
                      (the motion kit template, incl. modules/icons.js)
tools/cool-render/    cool-run · fit-size  (≤50 % CPU, ≤200 MB, 30 fps)
workspace/            generated: jobs/, .studio/config.json, i18n work files
README.md             Persian, references old paths — MUST BE REWRITTEN (§6.3)
```

There is **no `.github/` and no `docs/` directory yet.**

---

## 6. Remaining work, in order

### 6.1 Finish the bilingual layer (small, blocking for a clean README claim)

The strings added in §4.4–§4.6 (banner markup, `ui/engine.js` status lines, the
renamed agent-mode labels and notes) are new Persian copy and are **not** in the
dictionaries yet.

```bash
cd /Users/pedram/Developer/ai-agentic-video-studio
node scripts/extract-i18n.mjs --coverage      # lists the gaps, writes workspace/i18n-missing*.json
# translate every gap into ui/i18n.en.json (whole strings) — word-level gaps go to
# ui/i18n.words.json; do NOT put Persian in a value or build-i18n refuses
npm run i18n                                  # regenerates ui/i18n.js
npm run i18n:check                            # must report 0 gaps
```

Acceptance: `i18n:check` reports zero missing phrases, and in the panel
`__i18n.uncovered()` (exposed by the template) returns nothing after switching
to English and walking all four wizard steps + the jobs view + a completed job.

Also verify in a browser: header `English` button flips `lang`/`dir`, an
`<input>` value stays untouched, `[data-no-i18n]` (the new `pre` in the engine-off
banner and the beat preview) stays Persian-free... it stays *untouched*, and
dynamic strings like `«۳۲ صدای افکت · ۲ پنهان»` come out as English because they
match on WORDS.

### 6.2 GitHub Pages (the hosted panel)

Pages serves static files only, so the hosted panel is exactly `ui/` — and it
talks to the user's own engine through §4.4. No bundler, no build step.

1. **Deploy workflow** — create `.github/workflows/pages.yml`:
   `on: push: branches: [master]` (verify the actual default branch first, see
   6.4) + `workflow_dispatch`; job permissions
   `permissions: { contents: read, pages: write, id-token: write }`;
   `actions/upload-pages-artifact@v3` with `path: ui`;
   `actions/deploy-pages@v4`. **A successful `deploy-pages` run is what enables
   Pages** — important because `gh` is **not installed** on this machine, so the
   API cannot be called another way (a token + `curl` is the fallback).
2. **Check what `ui/` needs to stand alone**: it references `app.css`, `app.js`,
   `engine.js`, `i18n.js`, `assets/fonts/vazirmatn.css` + the three woff2 files —
   all inside `ui/`, so `path: ui` is sufficient. Confirm with
   `ls -R ui/assets`.
3. **Prove the bridge really works, not just with curl.** Serve `ui/` over
   **https on a non-loopback origin** (a tunnel, or a local self-signed host alias
   — `ENGINE.hosted` is true whenever the hostname is not loopback/`file:`), start
   the engine with `--allow-origin <that origin>` (or `pages`), and check:
   banner appears when the engine is off; retry boots the panel; a POST queues a
   job; the SSE log streams. Note the two browser realities in the README:
   Chrome treats loopback as potentially trustworthy (and needs the
   private-network answer, which is implemented); **Safari may refuse
   `https → http://127.0.0.1`** — the banner's last line already tells those users
   to open `http://127.0.0.1:8790` directly.
4. Do **not** add `.nojekyll` unless a file starting with `_` appears (none do).

Acceptance: `https://pedramgholizadeh.github.io/ai-agentic-video-studio/` loads
the panel in the visitor's language, shows the engine-off banner with the exact
command, and with the flag set on the owner's machine completes a real job.

### 6.3 Documentation set (all new files, English)

- **`README.md` — full rewrite** (the current one is Persian and documents
  `tools/video-studio/` paths). What it must contain, in this order:
  what it is + the three output types (screenshots/GIF would help — a still from
  `workspace/jobs/<id>/review/stills` is a legit source); *Why it is built this
  way* (SRT as truth, measured sound, agent queue, power limits); requirements
  (Node ≥ 20, ffmpeg + ffprobe, ~2 GB free, Whisper via HyperFrames); quickstart
  (`npm run setup` → `npm run doctor` → `npm start` → open `http://127.0.0.1:8790`);
  the four wizard steps; using it from a code agent (`engine.mode = "agent"`,
  `node cli.mjs next|claim|log|progress|done|fail|show|power`); the WebM-alpha
  rules of §3 as a table; hosting on GitHub Pages + the `--allow-origin` bridge;
  i18n architecture in one short section; a "facts are sacred" section; a
  troubleshooting table (`origin not allowed`, marker error, black layer,
  over-budget layer → `slim`, R128 `lufs: null` on short cues, GSAP checksum
  mismatch); licence + NOTICE pointer; contribution pointer.
  Keep the tone factual, no marketing adjectives, every command copy-pasteable.
- **`LICENSE`** — MIT, copyright line with the project/owner name the owner wants
  publicly (currently `pedramgholizadeh`), standard text, year 2026.
- **`NOTICE.md`** — synthesised SFX kit (no third-party recording is shipped;
  `scripts/build-sfx.mjs` regenerates it, CC0-clean by construction); **GSAP
  3.15.1 fetched at setup, not redistributed, pinned SHA-256 `3d1bea…190c1b`,
  GreenSock standard licence** (write the exact SHA in full — the short form is
  only a note here, take it from `scripts/vendor.mjs`); **Vazirmatn** woff2,
  OFL-1.1 (keep the upstream licence text beside the fonts); **Material Symbols**
  icons in `templates/overlay-2x1/icons/` and `assets/overlay-template/modules/icons.js`,
  Apache-2.0; HyperFrames (renderer, via npx); Whisper (transcription engine);
  ffmpeg. Note in `scripts/vendor.mjs` — the fonts need `npm run`-free vendoring
  (they are committed); state the exact paths for each.
- **`CONTRIBUTING.md`** — setup, `node --check`/doctor as the minimum gate, the
  `npm run` table, how to add a beat recipe (`lib/beats.mjs`), how to add an SFX
  cue (`CUE_MAP` in `lib/sfx.mjs` + a recipe in `scripts/build-sfx.mjs`), how to
  add an icon (`engine/fetch-icons.mjs`), how to add UI copy **and keep the
  dictionaries in sync** (§6.1 commands), the render rules a PR must not break
  (≤50 % CPU, ≤200 MB, 30 fps, no invented facts), commit style (the repo uses
  `add:` / `fix:` prefixes with a *why* subject — see
  `git log` in `/Users/pedram/Developer/pedramgholizadeh`).
- **`SECURITY.md`** — loopback bind (`127.0.0.1`, never `0.0.0.0`), no auth because
  there is none needed locally, the two-step opt-in bridge, the marker header,
  the path-traversal guards already in place (`safeName`, `root:` confinement in
  `lib/http.mjs` file routes — verify the job artifact routes confine to the job
  dir and mention it), how to report.
- **`CHANGELOG.md`** — keep-a-changelog, start at `1.0.0` describing the public
  release (motion engine, measured SFX, bilingual panel, Pages bridge).
- **`.github/ISSUE_TEMPLATE/`** (bug + feature) and **`PULL_REQUEST_TEMPLATE.md`**
  — the PR template must ask for the doctor output and, for any render change,
  the `ffprobe` line proving 30 fps / < 200 MB / alpha when expected.
- Delete or rewrite anything still referring to the private monorepo. Check with:
  `grep -rn "tools/video-studio\|\.qoder/skills\|pedram\|webiro\|/Users/pedram" .`
  (expected survivors: `lib/paths.mjs` and `lib/agent.mjs`'s cool-render
  *fallback* path, which is a documented optional location; `.gitignore` has none.)

### 6.4 Push it

**The target repo already exists and its default branch was reported as
`master`** (verify before branching — this harness could not reach the network in
the last session, so re-check):

```bash
cd /Users/pedram/Developer/ai-agentic-video-studio
git ls-remote --heads https://github.com/pedramgholizadeh/ai-agentic-video-studio.git
git init -b master
git add -A          # then READ `git status` before committing
git commit -m "add: agentic video studio 1.0.0 — motion layer engine, measured sound, bilingual panel"
git remote add origin https://github.com/pedramgholizadeh/ai-agentic-video-studio.git
git push -u origin master
```

Before the first commit, and again before the push, run the leak gate:

```bash
git status --short                      # workspace/, assets/sfx/, sfx-index.json, gsap.min.js MUST be absent
git ls-files | xargs grep -n "/Users/pedram\|pedramgholizadeh@\|webiro" || echo clean
du -sh $(git ls-files | head -200) 2>/dev/null | sort -h | tail   # no surprise binaries
```

HTTPS credentials on this machine work; `gh` CLI does **not** exist, so any
GitHub API step (Pages settings, branch protection) needs either the deploy
workflow to do it, or a `curl -H "Authorization: Bearer $TOKEN"` with a token the
user supplies — **ask before creating or uploading any token**.

### 6.5 Final end-to-end verification from a clean clone

This is the only test that proves the promise "anyone can use it". Do it in a
scratch copy, not in place:

```bash
cp -R /Users/pedram/Developer/ai-agentic-video-studio /tmp/studio-clone
cd /tmp/studio-clone && rm -rf workspace assets/sfx assets/sfx-index.json **/assets/vendor
npm run doctor        # says exactly what is missing
npm run setup         # 33 synthesised cues + GSAP checksum-verified
npm run doctor        # clean
npm start
```

Then, through `http://127.0.0.1:8790`: one **motion overlay** job from a real
video with a Persian SRT, sfx `on`, `balanced`, `ratio 9:16` and `2:1` each once,
using only ≤50 % CPU (`node cli.mjs power 50` → workers/bitrate, never `auto`) —
then check the deliverable:

- `scripts/motion.mjs inspect --file <layer>.webm` → `hasAlpha: true`, `fps: 30`,
  container tag `ALPHA_MODE=1`;
- size under the job's budget (200 MB default); if over → `slim --crf 30`, never
  `fit-size`;
- `sound.json` shows the *measured* lift per cue and `buried: 0`;
- `review/collage-preview.mp4` exists and the layer is visibly transparent over
  the base (black layer ⇒ the `-c:v libvpx-vp9` order is wrong, see §3);
- no invented copy: every card's text is a substring of the SRT.

Only after that is green: push (§6.4) and deploy Pages (§6.2).

---

## 7. Gotchas of this machine/harness — read before starting

- **The shell's cwd resets between Bash calls** (every call in the last session
  ended with `Shell cwd was reset to …`). Always `cd` inside the same command or
  use absolute paths / the `dir_path` argument.
- `timeout` is **not** installed (GNU coreutils `gtimeout` may be). Don't build
  commands around it.
- `gh` is **not installed**; `git` over HTTPS works.
- zsh expands globs before the tool sees them: quote patterns
  (`grep --include="*.mjs"`), otherwise `no matches found`.
- **ffmpeg writes stats to stderr** (`astats`, `ebur128`) — capture both streams.
- Node `fetch` can time out where `curl` succeeds on this machine (no proxy);
  `scripts/vendor.mjs` already falls back to curl/wget.
- The Edit tool needs the *current* exact text: after any `perl -pi` rewrite,
  re-`Read` the file before editing it. `perl -CSD -0pi` with Persian literals
  silently failed to match in this session — use the Edit tool for Persian text.
- Long renders are normal: **never** raise power to speed anything up, and never
  run two heavy jobs at once.
- `assets/sfx-index.json` regenerates on `loadIndex({refresh:true})`; it is
  generated and ignored, so never hand-edit it into a commit.

---

## 8. Decisions already made (so they are not reopened)

| Question | Decision |
|---|---|
| Ship the harvested Mixkit SFX? | **No** — synthesise with ffmpeg (`scripts/build-sfx.mjs`). |
| Ship GSAP? | **No** — fetch at setup, pinned SHA-256, licence stated in NOTICE. |
| Ship fonts/icons? | **Yes** — Vazirmatn (OFL) and Material Symbols (Apache-2.0) are redistributable with notice. |
| Panel language | **fa + en, auto-detected**, translation layer only; *the video stays Persian/RTL*. |
| Does the hosted panel run jobs on GitHub's servers? | **No.** Pages hosts the static panel; the engine is the user's own machine via loopback CORS + opt-in origin + marker header. |
| Default engine mode for a stranger | `agent` (queue + `HANDOFF.md`) keeps the owner's workflow; `studio` is the zero-network default and `provider` the OpenAI-compatible one. The name `qoder` is gone from the code. |
| Licence | MIT + `NOTICE.md`. |
