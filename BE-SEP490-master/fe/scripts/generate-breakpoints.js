import fs from "fs";
import path from "path";
import {
  BREAKPOINTS,
  HEIGHT_BREAKPOINTS,
} from "../src/data/constants/ui/layout";

const outputPath = path.resolve("src/styles/breakpoints.css");

const widthLines = Object.entries(BREAKPOINTS)
  .map(([key, value]) => `@custom-media --${key} (min-width: ${value}px);`)
  .join("\n");

const belowWidthLines = Object.entries(BREAKPOINTS)
  .map(
    ([key, value]) =>
      `@custom-media --below-${key} (max-width: ${value - 1}px);`,
  )
  .join("\n");

const heightLines = Object.entries(HEIGHT_BREAKPOINTS)
  .map(([key, value]) => `@custom-media --h-${key} (min-height: ${value}px);`)
  .join("\n");

const belowHeightLines = Object.entries(HEIGHT_BREAKPOINTS)
  .map(
    ([key, value]) =>
      `@custom-media --below-h-${key} (max-height: ${value - 1}px);`,
  )
  .join("\n");

const content = [
  widthLines,
  belowWidthLines,
  "",
  heightLines,
  belowHeightLines,
].join("\n");

fs.writeFileSync(outputPath, content);
console.log("Generated breakpoints.css");
