import NextImage, { type ImageProps } from "next/image";

import { resolveImageAsset } from "@/generated/image-assets";

/** Resolves optimized public images to their content-hashed build asset. */
export default function AssetImage({ src, ...props }: ImageProps) {
  const resolvedSrc = typeof src === "string" ? resolveImageAsset(src) : src;

  return <NextImage {...props} src={resolvedSrc} />;
}
