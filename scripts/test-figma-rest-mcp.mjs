import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const expectedTools = [
  "whoami",
  "get_metadata",
  "get_design_context",
  "get_screenshot",
  "download_assets",
];

const client = new Client({ name: "ocube-figma-rest-test", version: "1.0.0" });
const transport = new StdioClientTransport({
  command: process.execPath,
  args: ["scripts/figma-rest-mcp.mjs"],
  cwd: process.cwd(),
  stderr: "pipe",
});

try {
  await client.connect(transport);
  const { tools } = await client.listTools();
  const toolNames = tools.map((tool) => tool.name);
  const missing = expectedTools.filter((name) => !toolNames.includes(name));

  if (missing.length > 0) {
    throw new Error(`Missing MCP tools: ${missing.join(", ")}`);
  }

  process.stdout.write(`Figma REST MCP ready: ${toolNames.join(", ")}\n`);
} finally {
  await client.close();
}
