export interface PasswordOpts {
  length: number;
  lower: boolean;
  upper: boolean;
  digits: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
}

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.<>/?~";
const AMBIGUOUS = /[O0Il1|`'"\\]/g;

export function buildAlphabet(o: PasswordOpts): string {
  let a = "";
  if (o.lower) a += LOWER;
  if (o.upper) a += UPPER;
  if (o.digits) a += DIGITS;
  if (o.symbols) a += SYMBOLS;
  if (o.excludeAmbiguous) a = a.replace(AMBIGUOUS, "");
  return a;
}

export function generatePassword(o: PasswordOpts): string {
  const alpha = buildAlphabet(o);
  if (!alpha.length) return "";
  const buf = new Uint32Array(o.length);
  crypto.getRandomValues(buf);
  let out = "";
  for (let i = 0; i < o.length; i++) out += alpha[buf[i] % alpha.length];
  return out;
}

export function entropyBits(o: PasswordOpts): number {
  const n = buildAlphabet(o).length;
  if (n <= 1) return 0;
  return Math.round(o.length * Math.log2(n));
}

export function strengthLabel(bits: number): { label: string; tone: "weak" | "ok" | "good" | "strong" } {
  if (bits < 40) return { label: "Weak", tone: "weak" };
  if (bits < 60) return { label: "Fair", tone: "ok" };
  if (bits < 90) return { label: "Strong", tone: "good" };
  return { label: "Excellent", tone: "strong" };
}