import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "assets-private", "models");
const OUT_DIR = path.join(ROOT, "public", "assets");
const OUT_FILE = path.join(OUT_DIR, "studio-companion.bin");

const FILES_TO_PACK = [
  "Andarilho_rig_final.fbx",
  "Andarilho_Rig_NewTexture_Cloths_AlbedoTransparency.png",
  "Andarilho_Rig_NewTexture_Skin_AlbedoTransparency.png",
  "Andas_extra_Andas_extra_BaseMap.png",
];

// Deterministic keystream bytes for lightweight client-side obfuscation
const KEY = Uint8Array.from([
  0x44, 0x4c, 0x33, 0x44, 0x9a, 0x7f, 0x2c, 0xe1,
  0x58, 0xb3, 0x19, 0x6d, 0xc4, 0x0e, 0x87, 0x35,
]);

function xorTransform(buf) {
  const out = Buffer.allocUnsafe(buf.length);
  for (let i = 0; i < buf.length; i++) {
    out[i] = buf[i] ^ KEY[i % KEY.length] ^ ((i * 31) & 0xff);
  }
  return out;
}

const entries = [];
const chunks = [];
let offset = 0;

for (const name of FILES_TO_PACK) {
  const fullPath = path.join(SRC_DIR, name);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing source asset: ${fullPath}`);
  }
  const raw = fs.readFileSync(fullPath);
  entries.push({ name, offset, length: raw.length });
  chunks.push(raw);
  offset += raw.length;
}

const headerJson = Buffer.from(JSON.stringify({ v: 1, entries }), "utf-8");
const headerLen = Buffer.alloc(4);
headerLen.writeUInt32LE(headerJson.length, 0);

const plainBundle = Buffer.concat([headerLen, headerJson, ...chunks]);
const obfuscated = xorTransform(plainBundle);

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, obfuscated);

console.log(
  `Packed ${entries.length} protected 3D assets -> ${path.relative(ROOT, OUT_FILE)} (${(obfuscated.length / 1024 / 1024).toFixed(2)} MB)`
);
