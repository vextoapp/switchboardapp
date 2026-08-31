import { XMLParser, XMLBuilder } from "fast-xml-parser";

export interface XmlOptions {
  attrPrefix: string;
  preserveAttrs: boolean;
}

export function xmlToJson(input: string, opts: XmlOptions): string {
  const parser = new XMLParser({
    ignoreAttributes: !opts.preserveAttrs,
    attributeNamePrefix: opts.attrPrefix,
    parseAttributeValue: true,
    trimValues: true,
  });
  const data = parser.parse(input);
  return JSON.stringify(data, null, 2);
}

export function jsonToXml(input: string, opts: XmlOptions): string {
  const data = JSON.parse(input);
  const builder = new XMLBuilder({
    ignoreAttributes: !opts.preserveAttrs,
    attributeNamePrefix: opts.attrPrefix,
    format: true,
    indentBy: "  ",
  });
  return builder.build(data) as string;
}