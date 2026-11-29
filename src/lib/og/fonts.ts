import { readFile } from 'node:fs/promises';
import path from 'node:path';

type OgFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 500 | 600;
  style: 'normal' | 'italic';
};

const fontDir = path.join(process.cwd(), 'src/lib/og/fonts');

const fontFiles = [
  'Fraunces-600.ttf',
  'Fraunces-600-italic.ttf',
  'Inter-400.ttf',
  'Inter-500.ttf',
  'IBMPlexMono-400.ttf',
  'IBMPlexMono-500.ttf',
] as const;

function toArrayBuffer(buffer: Buffer): ArrayBuffer {
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength) as ArrayBuffer;
}

let pending: Promise<OgFont[]> | null = null;

async function readFonts(): Promise<OgFont[]> {
  const [fraunces, frauncesItalic, inter, interMedium, mono, monoMedium] = await Promise.all(
    fontFiles.map((file) => readFile(path.join(fontDir, file))),
  );

  return [
    { name: 'Fraunces', data: toArrayBuffer(fraunces), weight: 600, style: 'normal' },
    { name: 'Fraunces', data: toArrayBuffer(frauncesItalic), weight: 600, style: 'italic' },
    { name: 'Inter', data: toArrayBuffer(inter), weight: 400, style: 'normal' },
    { name: 'Inter', data: toArrayBuffer(interMedium), weight: 500, style: 'normal' },
    { name: 'IBM Plex Mono', data: toArrayBuffer(mono), weight: 400, style: 'normal' },
    { name: 'IBM Plex Mono', data: toArrayBuffer(monoMedium), weight: 500, style: 'normal' },
  ];
}

export function loadOgFonts() {
  if (!pending) {
    pending = readFonts().catch((error) => {
      pending = null;
      throw error;
    });
  }
  return pending;
}
