# SOUND — reel-clean

Use case: Instagram Reel (social, personal account). Licence check per source:

| Source | Files | Licence | OK for this use |
|---|---|---|---|
| Mixkit SFX (mixkit.co) | 12 SFX in assets/sfx/ | Mixkit Sound Effects Free License (web/social/podcasts/film; no redistribution in templates) | yes |
| Original take audio | voice + room tone | Pedram's own recording | yes |
| Music | none | — | deliberate decision (brief.md) |

Mix: voice = original master audio untouched (volume 1.0) · SFX = 36 cues at gain 0.10–0.34,
each delayed to its cue time (`adelay=all=1`), mixed with `amix normalize=0` (no level scaling),
AAC 192k @ 48 kHz. One ffmpeg pass (tools/mix-audio.mjs).

Grammar: riser→impact→sparkle avoided as a loop; accents: hook land (bass 0.34), compare slam
(hit-fast 0.30), equation morph (glass 0.22); everything else ≤ 0.20 under the voice.
Dry sections on purpose: 8–13 s, 112.5–116.9 s.

Measured on the exported MP4 (see delivery note): target integrated ≤ voice-forward,
true peak ≤ −1.5 dBTP.

Timestamps for the human (headphones):
1. t=0.15/0.42 — hook whoosh + bass hit
2. t=52.5/54.3 — equation morph + ۶۰۰ landing
3. t=94.7/97.9 — compare slam + check sparkle
4. t=85.0 — HyperMotion node snap
5. t=117.0 — brand pill glass
