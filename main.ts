// NusaStats — entry point (Node 22, stdlib only). The actual site lives in app/ next to this file:
// plain static files — ES modules plus CSS, no build step — that a browser loads from app/index.html, and
// everything it needs is bundled with it: no script, style, or content is fetched from the network at runtime.
// This program ships the entry: it copies app/ and screenshots/ into /output and writes /output/dossier.json,
// the summary the judge reads (screenshots, the first load's files and byte counts, and the source), using the
// vendored make.fun library. Do not touch vendor/makefun-frontend.ts: the scorer expects dossier.json to match
// byte for byte what its own copy of that library produces.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const ENTRY_DIR = fileURLToPath(new URL('.', import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
cpSync(join(ENTRY_DIR, 'app'), join(OUTPUT_DIR, 'app'), { recursive: true });
function copyScreenshots(src, dest) {
  mkdirSync(dest, { recursive: true });
  if (existsSync(src)) cpSync(src, dest, { recursive: true });
}

copyScreenshots(join(ENTRY_DIR, 'screenshots'), join(OUTPUT_DIR, 'screenshots'));

// The scorer's own limits (reference/gate.json): only text_max_bytes changes the byte counts; the rest reject
// an entry the scorer would reject outright — more than 4 screenshots or any one larger than 256 KiB; more
// than 993 files and folders inside app/ or over 16 MiB of app files in total. app/ is measured against
// /output's own 1000-entry ceiling, alongside its screenshots/ folder and dossier.json.
writeFileSync(
  join(OUTPUT_DIR, 'dossier.json'),
  buildDossier(OUTPUT_DIR, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
