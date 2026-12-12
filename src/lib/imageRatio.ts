import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Width ÷ height of a JPEG or PNG under /public, read from the file header.
 *
 * Server-only: pages are static, so this runs once at build time. It lets the
 * gallery give landscape shots wide tiles and phone shots tall ones without
 * hand-maintained dimensions in projectMedia.ts.
 */
const cache = new Map<string, number>();

export function imageRatio(publicPath: string, fallback = 0.75): number {
  const cached = cache.get(publicPath);
  if (cached) return cached;

  let ratio = fallback;
  try {
    const buf = readFileSync(join(process.cwd(), "public", publicPath));
    const size = jpegSize(buf) ?? pngSize(buf);
    if (size && size.width > 0 && size.height > 0) ratio = size.width / size.height;
  } catch {
    // Missing file: keep the fallback rather than fail the build.
  }
  cache.set(publicPath, ratio);
  return ratio;
}

function pngSize(buf: Buffer) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47) return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function jpegSize(buf: Buffer) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) {
      i += 1;
      continue;
    }
    const marker = buf[i + 1];
    // Fill bytes and markers that carry no length.
    if (marker === 0xff) {
      i += 1;
      continue;
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      i += 2;
      continue;
    }
    // Start-of-frame markers hold the dimensions (0xC4, 0xC8 and 0xCC do not).
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
}
