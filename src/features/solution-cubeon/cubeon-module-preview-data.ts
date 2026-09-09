export type CubeonModulePreviewData = {
  src: string;
  viewportHeight: number;
  imageWidth: number;
  imageHeight: number;
  imageScale: number;
  imageRight: number;
  imageBottom: number;
};

export const CUBEON_MODULE_PREVIEWS = [
  {
    src: "/assets/solution-cubeon/data-connect-screen.webp",
    viewportHeight: 778,
    imageWidth: 1672,
    imageHeight: 941,
    imageScale: 118.16,
    imageRight: -0.35,
    imageBottom: -1.3,
  },
  {
    src: "/assets/solution-cubeon/data-pipeline-screen.webp",
    viewportHeight: 790,
    imageWidth: 1672,
    imageHeight: 941,
    imageScale: 118.75,
    imageRight: -0.5,
    imageBottom: 0,
  },
  {
    src: "/assets/solution-cubeon/semantic-layer-screen.webp",
    viewportHeight: 758.18,
    imageWidth: 1672,
    imageHeight: 941,
    imageScale: 118.75,
    imageRight: -0.78,
    imageBottom: -4.2,
  },
  {
    src: "/assets/solution-cubeon/model-operations-screen.webp",
    viewportHeight: 735.26,
    imageWidth: 1672,
    imageHeight: 941,
    imageScale: 120.81,
    imageRight: -0.94,
    imageBottom: -8.18,
  },
  {
    src: "/assets/solution-cubeon/agent-operations-screen.webp",
    viewportHeight: 745.91,
    imageWidth: 1280,
    imageHeight: 746,
    imageScale: 100,
    imageRight: 0,
    imageBottom: 0,
  },
  {
    src: "/assets/solution-cubeon/workflow-orchestration-screen.webp",
    viewportHeight: 785.54,
    imageWidth: 1672,
    imageHeight: 941,
    imageScale: 118.08,
    imageRight: -1.27,
    imageBottom: 0,
  },
  {
    src: "/assets/solution-cubeon/governance-console-screen.webp",
    viewportHeight: 773.81,
    imageWidth: 1672,
    imageHeight: 941,
    imageScale: 118.5,
    imageRight: -0.78,
    imageBottom: -1.88,
  },
  {
    src: "/assets/solution-cubeon/work-copilot-screen.webp",
    viewportHeight: 774.81,
    imageWidth: 1672,
    imageHeight: 941,
    imageScale: 117.01,
    imageRight: -0.7,
    imageBottom: -1.16,
  },
] as const satisfies readonly CubeonModulePreviewData[];
