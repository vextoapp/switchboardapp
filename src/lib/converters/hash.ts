import { md5 } from "js-md5";

export type HashAlgo = "MD5" | "SHA-1" | "SHA-256" | "SHA-384" | "SHA-512";

function toHex(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let out = "";
  for (const b of bytes) out += b.toString(16).padStart(2, "0");
  return out;
}

export async function hashText(text: string, algo: HashAlgo): Promise<string> {
  if (algo === "MD5") return md5(text);
  const buf = await crypto.subtle.digest(algo, new TextEncoder().encode(text));
  return toHex(buf);
}

export async function hashFile(file: File, algo: HashAlgo): Promise<string> {
  const data = await file.arrayBuffer();
  if (algo === "MD5") return md5(new Uint8Array(data));
  const buf = await crypto.subtle.digest(algo, data);
  return toHex(buf);
}