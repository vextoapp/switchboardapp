interface ParsedCurl {
  url: string;
  method: string;
  headers: Record<string, string>;
  body?: string;
}

function tokenize(input: string): string[] {
  // Strip line continuations and normalize whitespace.
  const cleaned = input.replace(/\\\r?\n/g, " ").trim();
  const tokens: string[] = [];
  let i = 0;
  while (i < cleaned.length) {
    const c = cleaned[i];
    if (c === " " || c === "\t" || c === "\n") {
      i++;
      continue;
    }
    if (c === '"' || c === "'") {
      const quote = c;
      let buf = "";
      i++;
      while (i < cleaned.length && cleaned[i] !== quote) {
        if (cleaned[i] === "\\" && i + 1 < cleaned.length) {
          buf += cleaned[i + 1];
          i += 2;
        } else {
          buf += cleaned[i];
          i++;
        }
      }
      i++; // closing quote
      tokens.push(buf);
    } else {
      let buf = "";
      while (
        i < cleaned.length &&
        cleaned[i] !== " " &&
        cleaned[i] !== "\t" &&
        cleaned[i] !== "\n"
      ) {
        if (cleaned[i] === "\\" && i + 1 < cleaned.length) {
          buf += cleaned[i + 1];
          i += 2;
        } else {
          buf += cleaned[i];
          i++;
        }
      }
      tokens.push(buf);
    }
  }
  return tokens;
}

export function parseCurl(input: string): ParsedCurl {
  const tokens = tokenize(input);
  if (tokens[0] !== "curl") throw new Error("Command must start with `curl`");
  let url = "";
  let method = "GET";
  const headers: Record<string, string> = {};
  let body: string | undefined;

  for (let i = 1; i < tokens.length; i++) {
    const t = tokens[i];
    const next = () => tokens[++i];
    switch (t) {
      case "-X":
      case "--request":
        method = next().toUpperCase();
        break;
      case "-H":
      case "--header": {
        const h = next();
        const idx = h.indexOf(":");
        if (idx > -1) headers[h.slice(0, idx).trim()] = h.slice(idx + 1).trim();
        break;
      }
      case "-d":
      case "--data":
      case "--data-raw":
      case "--data-binary":
      case "--data-urlencode":
        body = next();
        if (method === "GET") method = "POST";
        break;
      case "-u":
      case "--user": {
        const creds = next();
        headers["Authorization"] = `Basic ${btoa(creds)}`;
        break;
      }
      case "-A":
      case "--user-agent":
        headers["User-Agent"] = next();
        break;
      case "-e":
      case "--referer":
        headers["Referer"] = next();
        break;
      case "--url":
        url = next();
        break;
      case "-b":
      case "--cookie":
        headers["Cookie"] = next();
        break;
      case "-I":
      case "--head":
        method = "HEAD";
        break;
      case "-L":
      case "--location":
      case "-k":
      case "--insecure":
      case "-s":
      case "--silent":
      case "-v":
      case "--verbose":
      case "--compressed":
        // ignored — no fetch equivalent
        break;
      default:
        if (!t.startsWith("-")) {
          if (!url) url = t;
        } else if (t.startsWith("--") && t.includes("=")) {
          // long opt with =value — ignore unknown
        } else {
          // unknown flag; skip its value heuristically (don't skip if next is also a flag)
        }
        break;
    }
  }

  if (!url) throw new Error("No URL found in curl command");
  return { url, method, headers, body };
}

export function curlToFetch(input: string): string {
  const parsed = parseCurl(input);
  const init: Record<string, unknown> = {};
  if (parsed.method !== "GET") init.method = parsed.method;
  if (Object.keys(parsed.headers).length > 0) init.headers = parsed.headers;
  if (parsed.body !== undefined) init.body = parsed.body;

  const initStr =
    Object.keys(init).length > 0
      ? `, ${JSON.stringify(init, null, 2)}`
      : "";

  return `const response = await fetch(${JSON.stringify(parsed.url)}${initStr});
const data = await response.json();
console.log(data);
`;
}