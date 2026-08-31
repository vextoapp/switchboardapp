import { nanoid, customAlphabet } from "nanoid";

export function uuidV4(): string {
  return crypto.randomUUID();
}

export function uuidV7(): string {
  const ts = BigInt(Date.now());
  const rand = new Uint8Array(10);
  crypto.getRandomValues(rand);
  const tsHex = ts.toString(16).padStart(12, "0");
  const b = new Uint8Array(16);
  for (let i = 0; i < 6; i++) b[i] = parseInt(tsHex.slice(i * 2, i * 2 + 2), 16);
  for (let i = 0; i < 10; i++) b[i + 6] = rand[i];
  b[6] = (b[6] & 0x0f) | 0x70;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

export function nanoIdGen(size = 21): string {
  return nanoid(size);
}

export function customId(alphabet: string, size: number): string {
  return customAlphabet(alphabet, size)();
}

export type IdKind = "uuid-v4" | "uuid-v7" | "nanoid" | "short";

export function generateBatch(kind: IdKind, count: number, size = 21): string[] {
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    switch (kind) {
      case "uuid-v4": out.push(uuidV4()); break;
      case "uuid-v7": out.push(uuidV7()); break;
      case "nanoid": out.push(nanoIdGen(size)); break;
      case "short": out.push(customId("23456789ABCDEFGHJKMNPQRSTUVWXYZ", size)); break;
    }
  }
  return out;
}