import { writeFile } from "node:fs/promises";

if (typeof fetch !== "function") {
  throw new Error("Node.js 18以降が必要です。");
}

// catalog.js はブラウザ向けなので、Node.js上では window を globalThis に対応させる。
globalThis.window = globalThis;

await import("./catalog.js");

const result = await globalThis.PromptCatalog.loadRemote();

const output = {
  generatedAt: new Date().toISOString(),
  source: result.source,
  accepted: result.accepted,
  data: result.data
};

await writeFile(
  new URL("./catalog.generated.json", import.meta.url),
  JSON.stringify(output),
  "utf8"
);

console.log(
  `catalog.generated.json を生成しました: ${result.accepted.toLocaleString()} tags`
);
