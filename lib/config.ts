import type { Biome } from "./types";

export const biomeArtwork: Record<Biome, { before: string; after: string }> = {
  wetland: { before: "wetland-dry.webp", after: "wetland-recovering.webp" },
  forest: { before: "forest-dry.png", after: "forest-recovering.png" },
  grassland: { before: "grassland-dry.png", after: "grassland-recovering.png" },
  mountain: { before: "forest-dry.png", after: "forest-recovering.png" },
};

export const gameConfig = {
  features: {
    debugPanel: process.env.NODE_ENV !== "production",
    sandboxRoute: true,
  },
  assetBasePath: "/game-assets",
  challengeCountdownSeconds: 8 * 60 * 42,
};

export function assetUrl(file: string) {
  return `${gameConfig.assetBasePath}/${file.replace(/^\/+/, "")}`;
}
