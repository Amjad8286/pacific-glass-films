import { readdirSync, readFileSync } from "node:fs";

/**
 * Width / height of every JPEG and PNG in public/gallery/media, keyed by public
 * path and read from the file headers. Called from next.config.mjs, so it only
 * ever runs where there is a filesystem.
 */
export function imageRatios() {
  const dir = new URL("../public/gallery/media/", import.meta.url);
  const ratios = {};
  for (const name of readdirSync(dir)) {
    if (!/\.(jpe?g|png)$/i.test(name)) continue;
    const buf = readFileSync(new URL(name, dir));
    const size = jpegSize(buf) ?? pngSize(buf);
    if (size && size.width > 0 && size.height > 0) {
      ratios[`/gallery/media/${name}`] = size.width / size.height;
    }
  }
  return ratios;
}

function pngSize(buf) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47) return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function jpegSize(buf) {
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
