import { minify as minifyJs } from "terser";
import { minify as minifyCss } from "csso";
import { minify as minifyHtml } from "html-minifier-terser";

export type MinifyMode = "js" | "css" | "html";

export interface MinifyResult {
  output: string;
  inputBytes: number;
  outputBytes: number;
  ratio: number;
}

export async function minify(input: string, mode: MinifyMode): Promise<MinifyResult> {
  let output = input;
  if (mode === "js") {
    const res = await minifyJs(input, {
      compress: true,
      mangle: true,
      format: { comments: false },
    });
    output = res.code ?? "";
  } else if (mode === "css") {
    output = minifyCss(input, { restructure: true }).css;
  } else {
    output = await minifyHtml(input, {
      collapseWhitespace: true,
      removeComments: true,
      removeRedundantAttributes: true,
      removeScriptTypeAttributes: true,
      removeStyleLinkTypeAttributes: true,
      minifyCSS: true,
      minifyJS: true,
      useShortDoctype: true,
    });
  }
  const inputBytes = new TextEncoder().encode(input).length;
  const outputBytes = new TextEncoder().encode(output).length;
  const ratio = inputBytes === 0 ? 0 : 1 - outputBytes / inputBytes;
  return { output, inputBytes, outputBytes, ratio };
}