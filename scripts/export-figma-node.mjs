import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const [fileKey, rawNodeId, outputPath] = process.argv.slice(2);

if (!fileKey || !rawNodeId || !outputPath) {
  throw new Error("Usage: node scripts/export-figma-node.mjs <file-key> <node-id> <output-path>");
}

const projectRoot = process.cwd();
const token = (await readFile(resolve(projectRoot, ".figma-token"), "utf8")).trim();
const nodeId = rawNodeId.replace("-", ":");
const response = await fetch(
  `https://api.figma.com/v1/files/${encodeURIComponent(fileKey)}/nodes?ids=${encodeURIComponent(nodeId)}`,
  { headers: { "X-Figma-Token": token } },
);

if (!response.ok) {
  throw new Error(`Figma REST API ${response.status}: ${(await response.text()).slice(0, 500)}`);
}

const data = await response.json();
const output = resolve(projectRoot, outputPath);

if (!output.startsWith(projectRoot)) {
  throw new Error("Output path must stay inside the project.");
}

await mkdir(dirname(output), { recursive: true });
await writeFile(output, JSON.stringify(data, null, 2));
console.log(`Saved Figma node ${nodeId} to ${output}`);
