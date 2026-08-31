export interface SlugOpts {
  separator: string;
  lower: boolean;
  maxLength: number; // 0 = no limit
  strict: boolean; // ascii only
}

export function slugify(input: string, o: SlugOpts): string {
  let s = input.normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  if (o.strict) s = s.replace(/[^a-zA-Z0-9\s-]/g, "");
  else s = s.replace(/[\u2000-\u206f\u2e00-\u2e7f'!"#$%&()*+,./:;<=>?@\[\]^_`{|}~]/g, " ");
  s = s.trim().replace(/[\s_-]+/g, o.separator);
  if (o.lower) s = s.toLowerCase();
  s = s.replace(new RegExp(`^${escapeRe(o.separator)}+|${escapeRe(o.separator)}+$`, "g"), "");
  if (o.maxLength > 0 && s.length > o.maxLength) {
    s = s.slice(0, o.maxLength).replace(new RegExp(`${escapeRe(o.separator)}[^${escapeRe(o.separator)}]*$`), "");
  }
  return s;
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}