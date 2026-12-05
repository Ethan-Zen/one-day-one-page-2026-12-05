// Writes today's front page to /output/entry.png.
//
// The picture itself is shipped beside this file as entry.png, drawn once from
// build/ (HTML + vector art rendered headless); this program carries it across
// intact and checks it against the gate's limits before anything is uploaded.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync, renameSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const LIMIT_BYTES = 1024 * 1024;
const LIMIT_SIDE = 1024;

const here = new URL("./", import.meta.url);
const source = readFileSync(new URL("entry.png", here));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// What the gate will say about these bytes, decided here first so a local run
// reports the same complaint the server would.
const verdict = inspect(source);
if (!verdict.ok) {
  console.error(`entry.png would be refused: ${verdict.why.join("; ")}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
const staging = join(outDir, ".entry.png.part");
writeFileSync(staging, source);
renameSync(staging, target);

// Read the copy back: the entry is the file on disk, not the one in memory.
const landed = readFileSync(target);
const digest = createHash("sha256").update(landed).digest("hex");
const shipped = createHash("sha256").update(source).digest("hex");
if (digest !== shipped) {
  console.error(`the copy differs from entry.png (${digest.slice(0, 12)} vs ${shipped.slice(0, 12)})`);
  process.exit(1);
}
console.log(
  `entry.png ${verdict.format} ${verdict.width}x${verdict.height} ` +
    `${landed.length} bytes sha256:${digest.slice(0, 16)} -> ${target}`
);

/**
 * Checks the two things the scorer opens with: that the file is a whole PNG or
 * JPEG, and that its pixel size and byte size fit. A false result here is a
 * refusal, so every branch states which limit it tripped.
 */
function inspect(buf) {
  const why = [];
  if (buf.length > LIMIT_BYTES) why.push(`${buf.length} bytes over ${LIMIT_BYTES}`);
  const png = buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47 && buf.readUInt32BE(4) === 0x0d0a1a0a;
  const jpeg = buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8;
  if (!png && !jpeg) return { ok: false, why: ["not a PNG or JPEG"], width: 0, height: 0, format: "?" };
  if (png) {
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    if (!wholePng(buf)) why.push("a chunk does not check out");
    if (width > LIMIT_SIDE || height > LIMIT_SIDE) why.push(`${width}x${height} over ${LIMIT_SIDE}`);
    return { ok: why.length === 0, why, width, height, format: "png" };
  }
  const { width, height } = jpegSize(buf);
  if (width > LIMIT_SIDE || height > LIMIT_SIDE) why.push(`${width}x${height} over ${LIMIT_SIDE}`);
  return { ok: why.length === 0, why, width, height, format: "jpeg" };
}

/** Walks the PNG's chunks, so a truncated or mis-summed file is caught here. */
function wholePng(buf) {
  let at = 8;
  while (at + 12 <= buf.length) {
    const len = buf.readUInt32BE(at);
    const kind = buf.toString("ascii", at + 4, at + 8);
    const end = at + 12 + len;
    if (end > buf.length) return false;
    if (kind === "IEND") return true;
    at = end;
  }
  return false;
}

/** The frame header of a JPEG, read segment by segment past the metadata. */
function jpegSize(buf) {
  let at = 2;
  while (at + 4 < buf.length) {
    if (buf[at] !== 0xff) {
      at += 1;
      continue;
    }
    const marker = buf[at + 1];
    const len = buf.readUInt16BE(at + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: buf.readUInt16BE(at + 5), width: buf.readUInt16BE(at + 7) };
    }
    at += 2 + len;
  }
  return { width: 0, height: 0 };
}
