import TurndownService from "turndown";

export function htmlToMarkdownClean(html: string, opts: { gfm?: boolean } = {}): string {
  const td = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
  });
  if (opts.gfm ?? true) {
    td.addRule("strikethrough", {
      filter: ["del", "s"] as Array<keyof HTMLElementTagNameMap>,
      replacement: (content) => `~~${content}~~`,
    });
  }
  return td.turndown(html);
}