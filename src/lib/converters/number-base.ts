export type Base = 2 | 8 | 10 | 16;

export interface ParsedNumber {
  value: bigint;
  signed: boolean;
}

export function parseBase(input: string, base: Base): ParsedNumber {
  const raw = input.trim().replace(/[_\s,]/g, "");
  if (!raw) throw new Error("Empty input");
  const neg = raw.startsWith("-");
  const body = neg ? raw.slice(1) : raw.startsWith("+") ? raw.slice(1) : raw;
  const stripped = stripPrefix(body, base);
  const re = baseRegex(base);
  if (!re.test(stripped)) throw new Error(`Invalid base-${base} digits`);
  const v = BigInt(prefixFor(base) + stripped.toLowerCase());
  return { value: neg ? -v : v, signed: neg };
}

function stripPrefix(s: string, base: Base): string {
  const l = s.toLowerCase();
  if (base === 16 && l.startsWith("0x")) return s.slice(2);
  if (base === 2 && l.startsWith("0b")) return s.slice(2);
  if (base === 8 && (l.startsWith("0o") || (l.startsWith("0") && s.length > 1))) {
    return l.startsWith("0o") ? s.slice(2) : s.slice(1);
  }
  return s;
}

function prefixFor(base: Base): string {
  return base === 16 ? "0x" : base === 2 ? "0b" : base === 8 ? "0o" : "";
}

function baseRegex(base: Base): RegExp {
  if (base === 2) return /^[01]+$/;
  if (base === 8) return /^[0-7]+$/;
  if (base === 10) return /^[0-9]+$/;
  return /^[0-9a-fA-F]+$/;
}

export function formatBase(v: bigint, base: Base): string {
  if (v < 0n) return "-" + (-v).toString(base);
  return v.toString(base);
}

export interface BitwiseResult {
  and: bigint;
  or: bigint;
  xor: bigint;
  notA: bigint; // 64-bit two's complement
  shl: bigint;
  shr: bigint;
}

const MASK64 = (1n << 64n) - 1n;

export function bitwise(a: bigint, b: bigint, shift: number): BitwiseResult {
  const sh = BigInt(Math.max(0, Math.min(63, shift)));
  return {
    and: a & b,
    or: a | b,
    xor: a ^ b,
    notA: (~a) & MASK64,
    shl: (a << sh) & MASK64,
    shr: a >> sh,
  };
}