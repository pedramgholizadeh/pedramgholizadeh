import fs from 'node:fs';
import path from 'node:path';
import { REPO_ROOT, SRT_TOOL, TEMPLATE_DIR, HYPERFRAMES_VERSION } from './paths.mjs';
import * as jobs from './jobs.mjs';

/**
 * The handoff an agent reads. `queued` jobs are not run by the panel; a worker
 * (the Qoder agent, with the `pedram` and `cool-render` skills) claims them and
 * writes progress back through the same files, so the browser keeps streaming.
 *
 * The contract is deliberately narrow: claim once, append to log.txt, rewrite
 * progress.json, finish with job.json.
 */
export function handoffDocument(job) {
  const p = jobs.paths(job.id);
  const c = job.config;
  const motion = (c.motion?.mode ?? 'motion') !== 'captions';
  const deliver = c.motion?.deliver === 'standalone' ? 'standalone' : 'overlay';
  const layerFile = `${p.out}/${job.id}.${motion && deliver === 'overlay' ? 'webm' : 'mp4'}`;

  const rows = [
    `| منبع | ${c.source?.video || c.source?.audio || c.source?.srt || '—'} |`,
    motion ? `| ویدیوی رفرنس (سبک) | ${c.source?.reference || '(ندارد — سلیقهٔ خانه)'} |` : null,
    `| نسبت | ${c.output?.ratio} |`,
    motion
      ? `| نوع خروجی | ${deliver === 'overlay' ? 'لایهٔ موشن گرافیک شفاف برای کلاژ روی ویدیوی اصلی' : 'فیلم موشن مستقل'} |`
      : `| نوع خروجی | فیلم زیرنویسی |`,
    motion
      ? `| چگالی / متریال | ${c.motion?.density || 'auto'} / ${c.motion?.material || 'glass'} |`
      : `| پس‌زمینه | ${c.output?.background} |\n| چیدمان | ${c.output?.layout || 'auto'} |`,
    motion
      ? `| صدای افکت | ${c.sound?.sfx === false ? 'خاموش' : `روشن — سطح ${c.sound?.level || 'balanced'}`} |`
      : null,
    `| کیفیت | ${c.output?.quality} · سقف حجم ${c.output?.maxMb} مگ |`,
    `| توان دستگاه | ${c.cpu?.pct ?? 50}٪ CPU |`,
    `| موتور | ${c.engine?.mode}${c.engine?.model ? ` · ${c.engine.provider}/${c.engine.model}` : ''} |`,
  ].filter(Boolean);

  return `# Handoff — ${job.id}

**انجام این کار را از همان ابتدا با اسکیل \`${motion ? 'pedram + video-production' : 'pedram'}\` (+ \`cool-render\`) شروع کن.** این شغل از پنل ویدیو استودیو ثبت شده و صاحبش خروجی ${motion && deliver === 'overlay' ? 'WebM شفاف در همان پوشه' : 'MP4 در همان پوشه'} را انتظار دارد.

## خواسته

| مورد | مقدار |
|---|---|
${rows.join('\n')}

## توضیح ادیت (کلمه‌به‌کلمه از کاربر)

${c.direction?.text || '(چیزی نوشته نشده)'}

## مسیرها

- پوشهٔ شغل: \`${p.root}\`
- ورودی: \`${p.input}\`
- خروجی نهایی: \`${layerFile}\`
- لاگ: \`${p.log}\`
- پیشرفت: \`${p.progress}\`
${motion ? `- ورقهٔ بیت (قابل ویرایش): \`${path.join(p.root, 'beats.json')}\`\n- پروفایل سبک (از رفرنس): \`${path.join(p.root, 'style.json')}\`\n- راهنمای گذاشتن لایه روی ویدیو: \`${path.join(p.out, 'DROP-IN.md')}\`\n` : ''}
## قرارداد به‌روز نگه‌داشتن پنل

پنل این فایل‌ها را tail می‌کند؛ تا وقتی آن‌ها را بنویسی، کاربر هیچی نمی‌بیند.

\`\`\`bash
S=${path.join(REPO_ROOT, 'tools/video-studio/cli.mjs')}
node $S claim ${job.id} --by agent
node $S log ${job.id} stage "شروع"
node $S progress ${job.id} ${motion ? 'beats' : 'scaffold'} 40
node $S progress ${job.id} render 70
node $S done ${job.id} ${layerFile}
# یا اگر خراب شد: node $S fail ${job.id} "دلیل"
\`\`\`

کلیدهای مرحله: \`${motion ? STAGES_MOTION : STAGES_CAPTIONS}\`.

## کاری که باید بکنی

${motion ? motionSteps(job, p, { deliver, c }) : captionsSteps(job, p, c)}

اگر خودت تصمیم خلاقانه‌ای گرفتی (برش، تأکید، ریتم) در \`notes/decisions.md\` بنویس و یک خط در لاگ بده.
`;
}

const STAGES_MOTION = 'prepare transcribe reference direction beats sfx scaffold check stills render composite fit verify';
const STAGES_CAPTIONS = 'prepare transcribe direction scaffold check stills render fit verify';

function motionSteps(job, p, { deliver, c }) {
  const M = path.join(REPO_ROOT, 'tools/video-studio/scripts/motion.mjs');
  const COOL = '~/.qoder/skills/cool-render/scripts/cool-run';
  const ratio = c.output?.ratio || '9:16';
  const overlay = deliver === 'overlay';
  return `همهٔ مراحل موتور موشن با یک اسکریپت باز می‌شوند: \`node ${M} <command> …\` (analyze · beats · sfx · write · stills · slim · collage · inspect).

پیش از هر چیز پوشهٔ شغل را وارد متغیر کن و توان دستگاه را بخوان — \`$COOL\` در همهٔ فرمان‌های زیر همان رندر با سقف ۵۰٪ CPU است و تعداد ورکر هرگز \`auto\` نمی‌شود:
\`\`\`bash
COOL=$HOME/.qoder/skills/cool-render/scripts/cool-run
node ${path.join(REPO_ROOT, 'tools/video-studio/cli.mjs')} power ${c.cpu?.pct ?? 50}   # workers / bitrate
\`\`\`

1. زیرنویس را بساز یا بردار (ساعت، نه متن، منبع حقیقت است):
   \`\`\`
   npx --yes hyperframes@${HYPERFRAMES_VERSION} transcribe <src> --dir <project> --engine whisper --model small --language fa --to srt --output ${p.input}/script.fa.srt
   \`\`\`
2. اگر ویدیوی رفرنس هست، سبک از آن درس داده می‌شود:
   \`node ${M} analyze --video <reference> --out ${p.root}/style.json\`
3. ورقهٔ بیت:
   \`\`\`
   node ${M} beats --srt ${p.input}/script.fa.srt --style ${p.root}/style.json --out ${p.root}/beats.json --ratio ${ratio} --deliver ${deliver} --density ${c.motion?.density || 'auto'} --material ${c.motion?.material || 'glass'}
   \`\`\`
   **beats.json را بازبینی و در صورت لازم دستی ویرایش کن** — متن کارت‌ها باید خودِ کلمات گفتار باشد؛ هیچ عدد، ادعا یا نامی که در SRT نیست اضافه نشود.
4. صدای افکت (اگر روشن است): \`node ${M} sfx --beats ${p.root}/beats.json --out ${p.out} --level ${c.sound?.level || 'balanced'} --voice <master.mp4>\` — سطح هر صدا با اندازه‌گیری تأیید می‌شود، نه با حدس.
5. لایه را بنویس: \`node ${M} write --beats ${p.root}/beats.json --dir ${p.project} --ratio ${ratio} --deliver ${deliver}\`
6. \`$COOL npx --yes hyperframes@${HYPERFRAMES_VERSION} check --json\` باید صفر خطا بدهد. بعد زمان استیل‌ها را از خود ورقهٔ بیت بگیر (نه از تقسیم مساویِ مدت — وگرنه فریم‌های خالی بین کارت‌ها می‌آید) و بازبینی کن:
   \`\`\`
   node ${M} stills --beats ${p.root}/beats.json
   $COOL npx --yes hyperframes@${HYPERFRAMES_VERSION} snapshot --at <at> --out ${p.root}/review/stills
   \`\`\`
7. ${
    overlay
      ? `رندر لایه تک‌مرحله‌ای است: \`--format webm --fps 30\`. **\`--max-bitrate\` را نگیر** — مخصوص MP4 است و کدگذاری WebM را می‌شکند:
   \`\`\`
   $COOL npx --yes hyperframes@${HYPERFRAMES_VERSION} render . -o ${layerFile(job, deliver)} --format webm --fps 30 --quality ${c.output?.quality || 'delivery'} --workers <n>
   node ${M} inspect --file ${layerFile(job, deliver)}
   \`\`\`
   باید \`hasAlpha: true\` و \`fps: 30\` بدهد. \`pix_fmt\` در VP9ِ آلفادار \`yuv420p\` گزارش می‌شود و این نشانهٔ خرابی نیست؛ ملاک، برچسب \`ALPHA_MODE=1\` در کانتینر است. **هرگز \`fit-size\` روی لایه اجرا نکن**: تنها کدگذار آن libx264/\`yuv420p\` است و آلفا را پهن می‌کند؛ اگر از سقف حجم گذشت، \`node ${M} slim --file <لایه> --out <لایه> --crf 30\` (با crf بالاتر تکرار کن).`
      : `رندر MP4 با \`--video-bitrate\` و \`--max-bitrate\` و در انتها \`fit-size\`؛ تعداد ورکر و بیت‌ریت از \`node ${path.join(REPO_ROOT, 'tools/video-studio/cli.mjs')} power ${c.cpu?.pct ?? 50}\`.`
  }
8. پیش‌نمایش کلاژ و راهنمای تدوین (این پیش‌نمایش را به صاحب کار نشان بده تا تصمیم واقعی دیده شود):
   \`node ${M} collage --base <ویدیوی کاربر> --layer <لایه> --out ${p.root}/review/collage-preview.mp4${c.sound?.sfx === false ? '' : ` --sfx <wav>`} --note ${p.out} --beats <تعداد بیت>\`
   اگر خودت با ffmpeg کلاژ می‌کنی، **قبل از ورودی لایه \`-c:v libvpx-vp9\` بگذار**: کدگذار داخلیِ ffmpeg صفحهٔ آلفای WebM را دور می‌ریزد و لایه به‌جای شفاف، سیاه دیده می‌شود.
9. حقیقت مقدس است: عدد، ادعا یا نامی اضافه نکن. موتور بیت فقط کلمات خود گفتار را روی کارت می‌آورد.`;
}

/** The delivery file name the panel expects for this job and mode. */
function layerFile(job, deliver) {
  return path.join(jobs.paths(job.id).out, `${job.id}.${deliver === 'overlay' ? 'webm' : 'mp4'}`);
}

function captionsSteps(job, p, c) {
  return `1. \`node ${SRT_TOOL} all <project>\` را برای زیرنویس به کار بگیر؛ اگر زیرنویس نیست این دستور تایید‌شده را اجرا کن (\`--to\` فرمت است، نه مسیر؛ خروجی با \`--output\`):
   \`\`\`
   npx --yes hyperframes@${HYPERFRAMES_VERSION} transcribe <src> --dir <project> --engine whisper --model small --language fa --to srt --output <input>/script.fa.srt
   \`\`\`
2. پروژه را از \`${TEMPLATE_DIR}\` بساز و بوم را به ${c.output?.ratio} ببر.
3. پس‌زمینهٔ «${c.output?.background}» و چیدمان درخواستی را در \`index.html\` بنویس.
4. \`npx hyperframes check --json\` باید بدون خطا رد شود، بعد \`snapshot\` و بازبینی استیل‌ها.
5. رندر فقط با \`~/.qoder/skills/cool-render/scripts/cool-run\`؛ تعداد ورکر و بیت‌ریت را از \`node ${path.join(REPO_ROOT, 'tools/video-studio/cli.mjs')} power ${c.cpu?.pct ?? 50}\` بگیر (روی رم ۸ گیگ HyperFrames خودش را به ۱ ورکر محدود می‌کند). در انتها \`fit-size\` و \`ffprobe\`.
6. حقیقت مقدس است: عدد، ادعا یا نامی اضافه نکن.`;
}

/** Mark the job queued and drop the brief an agent will pick up. */
export function enqueue(job) {
  const p = jobs.paths(job.id);
  fs.writeFileSync(p.handoff, handoffDocument(job), 'utf8');
  jobs.appendLog(job.id, 'queue', 'در صف عامل (Qoder) — منتظر بیدار شدن کارگر');
  return jobs.setStatus(job.id, 'queued', { handoffAt: new Date().toISOString() });
}

export function pendingCount() {
  return jobs.list().filter((j) => j.status === 'queued').length;
}
