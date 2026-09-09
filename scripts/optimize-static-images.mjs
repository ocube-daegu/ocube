import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const heroImages = [
  { source: "public/assets/global-partners/hero.jpg" },
  { source: "public/assets/solution-evcp/hero.png" },
  { source: "public/assets/company/hero.jpg", mobile: true },
  { source: "public/assets/business-si/hero.png" },
  { source: "public/assets/business-embedded/hero.jpg" },
  { source: "public/assets/business-ax/hero.png" },
  { source: "public/assets/solution-agentq/hero.png" },
  { source: "public/assets/solution/hero.png" },
  { source: "public/assets/contact/contact-bg.png", mobile: true },
];

const contentImages = [
  "public/assets/home-refresh/case-smart-optimizer.png",
  "public/assets/home-refresh/case-paper-ai-ot.png",
  "public/assets/home-refresh/case-ev-platform.png",
  "public/assets/home-refresh/case-carplay-android-auto.png",
  "public/assets/home-refresh/case-finance-si.png",
  "public/assets/home-refresh/case-thinq-cloud.png",
  "public/assets/about/vision-boardroom.jpg",
  "public/assets/company/slogan.png",
  "public/assets/company/vision.png",
  "public/assets/company/mission.png",
  "public/assets/solution-qvision/traffic.png",
  "public/assets/solution-qvision/pothole.png",
  "public/assets/solution-evcp/dashboard.png",
  "public/assets/solution-cubeon/work-copilot-screen.png",
  "public/assets/business-ax/project-case-01.png",
  "public/assets/business-ax/project-case-02.png",
  "public/assets/business-ax/project-case-03.png",
  "public/assets/business-embedded/project-case-01.png",
  "public/assets/business-embedded/project-case-02.png",
  "public/assets/business-embedded/project-case-03.png",
  "public/assets/business-si/project-case-01.png",
  "public/assets/business-si/project-case-02.png",
  "public/assets/business-si/project-case-03.png",
  "public/assets/solution-qdata/dashboard.png",
  "public/assets/solution-cubeon/workflow-orchestration-screen.png",
  "public/assets/license-qt/qt-creator.jpg",
  "public/assets/solution-qdata/feature-processing.jpg",
  "public/assets/solution-qdata/feature-chunking.jpg",
  "public/assets/solution-qdata/feature-embedding.jpg",
  "public/assets/solution-qdata/feature-recovery.jpg",
  "public/assets/solution-qdata/feature-access.jpg",
  "public/assets/solution-cubeon/semantic-layer-screen.png",
  "public/assets/solution-cubeon/governance-console-screen.png",
  "public/assets/solution-cubeon/data-pipeline-screen.png",
  "public/assets/solution-cubeon/model-operations-screen.png",
  "public/assets/solution-qvision/intro.jpg",
  "public/assets/solution-cubeon/data-connect-screen.png",
  "public/assets/solution-qdrive/features/feature-fleet-control.png",
  "public/assets/solution-qdrive/features/feature-vehicle-driver-operations.png",
  "public/assets/solution-qdrive/features/feature-driver-dashboard.png",
  "public/assets/solution-qdrive/features/feature-policy-report-agent.png",
  "public/assets/solution-qdrive/features/feature-driver-safety-coaching.png",
  "public/assets/solution-qdrive/features/feature-carbon-analysis-validation.png",
  "public/assets/solution-qdrive/dashboard.png",
  "public/assets/business-ax/application-main.png",
  "public/assets/solution-agentq/dashboard.png",
  "public/assets/solution-factoryq/dashboard.png",
  "public/assets/solution-cubeon/agent-operations-screen.png",
  "public/assets/about/value-challenge.png",
  "public/assets/about/value-passion.png",
  "public/assets/about/value-customer.png",
];

function outputPath(sourcePath, suffix = "") {
  const extension = path.extname(sourcePath);
  return sourcePath.slice(0, -extension.length) + suffix + ".webp";
}

async function writeWebp(sourcePath, targetPath, width, quality) {
  const absoluteSource = path.join(projectRoot, sourcePath);
  const absoluteTarget = path.join(projectRoot, targetPath);

  const buffer = await sharp(absoluteSource)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, alphaQuality: 90, effort: 6, smartSubsample: true })
    .toBuffer();

  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      await fs.promises.writeFile(absoluteTarget, buffer);
      return;
    } catch (err) {
      if (attempt === 4) throw err;
      await new Promise((resolve) => setTimeout(resolve, 150 * (attempt + 1)));
    }
  }
}

for (const image of heroImages) {
  const jobs = [writeWebp(image.source, outputPath(image.source), 1920, 82)];

  if (image.mobile) {
    jobs.push(writeWebp(image.source, outputPath(image.source, "-mobile"), 960, 78));
  }

  await Promise.all(jobs);
}

for (const sourcePath of contentImages) {
  await writeWebp(sourcePath, outputPath(sourcePath), 1920, 86);
}

console.log(`Optimized ${heroImages.length} heroes and ${contentImages.length} content images.`);
