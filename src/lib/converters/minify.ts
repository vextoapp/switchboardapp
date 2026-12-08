// The minifiers load on first use: they only run in the browser, and csso can't load on the
// Cloudflare server (it broke server rendering of /minify).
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
    const { minify: minifyJs } = await import("terser");
    const res = await minifyJs(input, {
      compress: true,
      mangle: true,
      format: { comments: false },
    });
    output = res.code ?? "";
  } else if (mode === "css") {
    const { minify: minifyCss } = await import("csso");
    output = minifyCss(input, { restructure: true }).css;
  } else {
    // The package's default entry pulls in Node-only clean-css; this is its browser bundle.
    const { minify: minifyHtml } = await import("html-minifier-terser/dist/htmlminifier.esm.bundle");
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