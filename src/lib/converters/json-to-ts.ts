import {
  quicktype,
  InputData,
  jsonInputForTargetLanguage,
} from "quicktype-core";

export async function jsonToTypeScript(
  json: string,
  topLevelName = "Root",
): Promise<string> {
  // Validate JSON first for a clean error message.
  JSON.parse(json);

  const jsonInput = jsonInputForTargetLanguage("typescript");
  await jsonInput.addSource({
    name: topLevelName,
    samples: [json],
  });

  const inputData = new InputData();
  inputData.addInput(jsonInput);

  const { lines } = await quicktype({
    inputData,
    lang: "typescript",
    rendererOptions: {
      "just-types": "true",
      "prefer-unions": "true",
    },
  });

  return lines.join("\n");
}