import { marked } from "marked";
import TurndownService from "turndown";
import DOMPurify from "dompurify";

// SSR-safe DOMPurify sanitizer. In the browser, DOMPurify uses window.
// On the server, fall back to stripping all tags (sanitized HTML is only
// ever rendered in the browser anyway).
function basicSanitize(html: string): string {
  if (typeof window === "undefined") {
    return html.replace(/<[^>]*>/g, "");
  }
  return DOMPurify.sanitize(html, {
    FORBID_TAGS: ["iframe", "object", "embed", "base", "form", "frame", "frameset"],
    FORBID_ATTR: ["srcdoc", "formaction"],
  });
}

function newTurndown(gfm: boolean): TurndownService {
  const td = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
  });
  if (gfm) {
    // Lightweight strikethrough rule; tables/task lists handled via marked on the way in.
    td.addRule("strikethrough", {
      filter: ["del", "s"] as Array<keyof HTMLElementTagNameMap>,
      replacement: (content) => `~~${content}~~`,
    });
  }
  return td;
}

export function markdownToHtml(md: string, opts: { gfm?: boolean } = {}): string {
  marked.setOptions({ gfm: opts.gfm ?? true, breaks: false });
  return marked.parse(md, { async: false }) as string;
}

export function htmlToMarkdown(html: string, opts: { gfm?: boolean; sanitize?: boolean } = {}): string {
  const cleaned = opts.sanitize === false ? html : basicSanitize(html);
  return newTurndown(opts.gfm ?? true).turndown(cleaned);
}

export function sanitizeHtml(html: string): string {
  return basicSanitize(html);
}