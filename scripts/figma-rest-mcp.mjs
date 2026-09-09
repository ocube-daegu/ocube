import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const FIGMA_API = "https://api.figma.com/v1";
const TOKEN_FILE = resolve(process.cwd(), ".figma-token");
const TOKEN_PLACEHOLDER = "PASTE_A_NEW_FIGMA_PAT_HERE";

async function readToken() {
  const token = (await readFile(TOKEN_FILE, "utf8")).trim();

  if (!token || token === TOKEN_PLACEHOLDER) {
    throw new Error("Add a fresh Figma personal access token to .figma-token and restart Codex.");
  }

  return token;
}

async function figmaRequest(pathname) {
  const token = await readToken();
  const response = await fetch(`${FIGMA_API}${pathname}`, {
    headers: { "X-Figma-Token": token },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Figma REST API ${response.status}: ${message.slice(0, 500)}`);
  }

  return response.json();
}

function normalizeNodeId(nodeId) {
  return nodeId.replace("-", ":");
}

function compactPaint(paint) {
  if (!paint || paint.visible === false) return null;

  return {
    type: paint.type,
    color: paint.color,
    opacity: paint.opacity,
    blendMode: paint.blendMode,
    imageRef: paint.imageRef,
    scaleMode: paint.scaleMode,
    scalingFactor: paint.scalingFactor,
  };
}

function compactNode(node, depth, maxDepth) {
  const compact = {
    id: node.id,
    name: node.name,
    type: node.type,
    visible: node.visible,
    absoluteBoundingBox: node.absoluteBoundingBox,
    absoluteRenderBounds: node.absoluteRenderBounds,
    constraints: node.constraints,
    clipsContent: node.clipsContent,
    cornerRadius: node.cornerRadius,
    rectangleCornerRadii: node.rectangleCornerRadii,
    opacity: node.opacity,
    blendMode: node.blendMode,
    layoutMode: node.layoutMode,
    layoutWrap: node.layoutWrap,
    itemSpacing: node.itemSpacing,
    counterAxisSpacing: node.counterAxisSpacing,
    paddingTop: node.paddingTop,
    paddingRight: node.paddingRight,
    paddingBottom: node.paddingBottom,
    paddingLeft: node.paddingLeft,
    primaryAxisAlignItems: node.primaryAxisAlignItems,
    counterAxisAlignItems: node.counterAxisAlignItems,
    layoutSizingHorizontal: node.layoutSizingHorizontal,
    layoutSizingVertical: node.layoutSizingVertical,
    characters: node.characters,
    style: node.style,
    fills: node.fills?.map(compactPaint).filter(Boolean),
    strokes: node.strokes?.map(compactPaint).filter(Boolean),
    strokeWeight: node.strokeWeight,
    effects: node.effects,
    componentId: node.componentId,
  };

  if (depth < maxDepth && Array.isArray(node.children)) {
    compact.children = node.children
      .filter((child) => child.visible !== false)
      .map((child) => compactNode(child, depth + 1, maxDepth));
  }

  return Object.fromEntries(Object.entries(compact).filter(([, value]) => value !== undefined));
}

function collectImageRefs(node, refs = new Set()) {
  for (const fill of node.fills ?? []) {
    if (fill.type === "IMAGE" && fill.imageRef) refs.add(fill.imageRef);
  }

  for (const child of node.children ?? []) collectImageRefs(child, refs);
  return refs;
}

async function getNode(fileKey, nodeId) {
  const normalizedId = normalizeNodeId(nodeId);
  const result = await figmaRequest(
    `/files/${encodeURIComponent(fileKey)}/nodes?ids=${encodeURIComponent(normalizedId)}`,
  );
  const entry = result.nodes?.[normalizedId] ?? result.nodes?.[nodeId];

  if (!entry?.document)
    throw new Error(`Figma node ${normalizedId} was not found or is inaccessible.`);
  return { node: entry.document, components: result.components ?? {}, styles: result.styles ?? {} };
}

async function getRenderUrl(fileKey, nodeId, format, scale) {
  const normalizedId = normalizeNodeId(nodeId);
  const query = new URLSearchParams({
    ids: normalizedId,
    format,
    scale: String(scale),
    use_absolute_bounds: "true",
  });
  const result = await figmaRequest(`/images/${encodeURIComponent(fileKey)}?${query}`);
  const url = result.images?.[normalizedId] ?? result.images?.[nodeId];

  if (!url) throw new Error(`Figma could not render node ${normalizedId}.`);
  return url;
}

function renderScale(node, maxDimension) {
  const bounds = node.absoluteRenderBounds ?? node.absoluteBoundingBox;
  if (!bounds) return 1;
  return Math.max(0.01, Math.min(4, maxDimension / Math.max(bounds.width, bounds.height)));
}

function textResult(value) {
  const text = JSON.stringify(value, null, 2);
  return { content: [{ type: "text", text }], structuredContent: value };
}

function errorResult(error) {
  const message = error instanceof Error ? error.message : String(error);
  return { content: [{ type: "text", text: message }], isError: true };
}

const server = new McpServer(
  { name: "ocube-figma-rest", version: "1.0.0" },
  {
    instructions:
      "Read-only Figma REST tools authenticated by the local .figma-token file. Never request, print, or return the token.",
  },
);

server.registerTool(
  "whoami",
  {
    title: "Figma account",
    description: "Return the Figma account associated with the local personal access token.",
    inputSchema: {},
  },
  async () => {
    try {
      return textResult(await figmaRequest("/me"));
    } catch (error) {
      return errorResult(error);
    }
  },
);

server.registerTool(
  "get_metadata",
  {
    title: "Get Figma node metadata",
    description:
      "Return a compact, depth-limited Figma node tree with geometry and layout metadata.",
    inputSchema: {
      fileKey: z.string().min(1),
      nodeId: z.string().min(1),
      maxDepth: z.number().int().min(1).max(12).default(5),
    },
  },
  async ({ fileKey, nodeId, maxDepth }) => {
    try {
      const { node, components, styles } = await getNode(fileKey, nodeId);
      return textResult({ node: compactNode(node, 0, maxDepth), components, styles });
    } catch (error) {
      return errorResult(error);
    }
  },
);

server.registerTool(
  "get_design_context",
  {
    title: "Get Figma design context",
    description:
      "Return compact design structure, layout properties, component/style maps, a rendered PNG URL, and image-fill URLs for a Figma node.",
    inputSchema: {
      fileKey: z.string().min(1),
      nodeId: z.string().min(1),
      clientFrameworks: z.string().optional(),
      clientLanguages: z.string().optional(),
      maxDepth: z.number().int().min(1).max(12).default(7),
      maxDimension: z.number().int().min(256).max(4096).default(2048),
    },
  },
  async ({ fileKey, nodeId, clientFrameworks, clientLanguages, maxDepth, maxDimension }) => {
    try {
      const { node, components, styles } = await getNode(fileKey, nodeId);
      const scale = renderScale(node, maxDimension);
      const screenshotUrl = await getRenderUrl(fileKey, nodeId, "png", scale);
      const imageRefs = [...collectImageRefs(node)];
      const imageFillResponse = imageRefs.length
        ? await figmaRequest(`/files/${encodeURIComponent(fileKey)}/images`)
        : { meta: { images: {} } };
      const allImageFills = imageFillResponse.meta?.images ?? {};
      const imageFills = Object.fromEntries(
        imageRefs.filter((ref) => allImageFills[ref]).map((ref) => [ref, allImageFills[ref]]),
      );

      return textResult({
        fileKey,
        nodeId: normalizeNodeId(nodeId),
        clientFrameworks,
        clientLanguages,
        screenshot: { url: screenshotUrl, scale },
        node: compactNode(node, 0, maxDepth),
        components,
        styles,
        imageFills,
      });
    } catch (error) {
      return errorResult(error);
    }
  },
);

server.registerTool(
  "get_screenshot",
  {
    title: "Render Figma node screenshot",
    description: "Render a Figma node and return the PNG inline with its source metadata.",
    inputSchema: {
      fileKey: z.string().min(1),
      nodeId: z.string().min(1),
      maxDimension: z.number().int().min(256).max(4096).default(2048),
    },
  },
  async ({ fileKey, nodeId, maxDimension }) => {
    try {
      const { node } = await getNode(fileKey, nodeId);
      const scale = renderScale(node, maxDimension);
      const url = await getRenderUrl(fileKey, nodeId, "png", scale);
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Figma image download failed with ${response.status}.`);
      const data = Buffer.from(await response.arrayBuffer()).toString("base64");
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ fileKey, nodeId: normalizeNodeId(nodeId), scale, url }),
          },
          { type: "image", data, mimeType: response.headers.get("content-type") ?? "image/png" },
        ],
      };
    } catch (error) {
      return errorResult(error);
    }
  },
);

server.registerTool(
  "download_assets",
  {
    title: "Get Figma asset URLs",
    description: "Return image-fill assets plus PNG and SVG render URLs for a Figma node.",
    inputSchema: {
      fileKey: z.string().min(1),
      nodeId: z.string().min(1),
      scale: z.number().min(0.01).max(4).default(1),
    },
  },
  async ({ fileKey, nodeId, scale }) => {
    try {
      const { node } = await getNode(fileKey, nodeId);
      const imageRefs = [...collectImageRefs(node)];
      const imageFillResponse = imageRefs.length
        ? await figmaRequest(`/files/${encodeURIComponent(fileKey)}/images`)
        : { meta: { images: {} } };
      const allImageFills = imageFillResponse.meta?.images ?? {};
      const rawImages = Object.fromEntries(
        imageRefs.filter((ref) => allImageFills[ref]).map((ref) => [ref, allImageFills[ref]]),
      );
      const [png, svg] = await Promise.all([
        getRenderUrl(fileKey, nodeId, "png", scale),
        getRenderUrl(fileKey, nodeId, "svg", scale),
      ]);
      return textResult({ rawImages, renderedNode: { png, svg } });
    } catch (error) {
      return errorResult(error);
    }
  },
);

const transport = new StdioServerTransport();
await server.connect(transport);
