# Overlay map — claude-video-edit

## Deliverable

`renders/overlay-claude_2x1_alpha.webm` — VP9 + alpha, 1920 × 960, 30 fps CFR,
143.61 s, **4.4 MB**, Opus stereo 48 kHz. Rendered at half power (`cool-run`,
`--workers 2`), CRF 22.

Layer above the user's original 2:1 footage. Times are **original video time**
(no shift). Total 143.58 s, 30 fps.

| # | In | Out | Position | Content |
|---|---|---|---|---|
| 1 | 0.4 | 7.6 | top-right | glass chip «تدوین ویدیو با کلود» + `movie_edit`, typed |
| 2 | 8.4 | 15.8 | left upper | «چه اتفاقی می‌افته؟» + `neurology`, words reveal |
| 3 | 16.4 | 23.6 | top-left | badge «اوپوس ۵ / درک ویدیو» + `psychology`, rings + meter |
| 4 | 24.8 | 32.2 | bottom-left | ffmpeg terminal, command typed char-by-char |
| 5 | 33.0 | 42.2 | right stack | 4 capability chips: cut, audio, subtitle, convert |
| 6 | 43.6 | 52.2 | bottom-left | AI → FFmpeg link drawing, spark travels |
| 7 | 53.2 | 62.2 | top-right | detection HUD: 1080p, FPS counter 0→30, scan line |
| 8 | 62.6 | 67.2 | top-right | 600 frames counter, `20s × 30fps` |
| 9 | 67.8 | 78.8 | bottom strip | waveform, silence zones, moving playhead |
| 10 | 79.4 | 85.8 | left | transcription card: timecode typed, Persian line wipe |
| 11 | 86.6 | 98.6 | top-right | tool chain: prompt → SRT → tool → animation → render |
| 12 | 99.4 | 112.2 | bottom-right | HyperMotion render progress 0→100%, completion pulse |
| 13 | 112.9 | 123.0 | left | «درک ساختار ویدیو» + نیت / ریتم / ساختار |
| 14 | 129.6 | 135.1 | top-right | `GLM 5.3 Flash` badge |
| 15 | 135.8 | 143.4 | bottom-left | signature «پدرام — تدوین و انیمیشن با AI» |

Empty stretches are intentional: the footage carries the story between beats.

## Compositing

- **Premiere Pro / DaVinci Resolve**: import the WebM (VP9 + alpha), place it on
  the track above the footage, blend mode Normal. Audio goes on its own track;
  duck it under the voice (SFX peaks sit around −4 dBFS).
- **Web / OBS / browser**: add the WebM as a media source over the video.
- 1920 × 960, 30 fps CFR, exactly the length of the source footage (143.58 s).
- No ProRes 4444 master: at this length it is ~2 GB, ten times the 200 MB budget.
  If an editing app refuses WebM, ask before generating an oversized ProRes cut.
