import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

export type SourceFile = {
  name: string;
  code: string;
};

const sourceDirectory = path.join(
  process.cwd(),
  "..",
  "..",
  "packages",
  "ui",
  "src",
);

// Components live in src/components; optional add-ons (the light) live in
// src/extras.
export async function getComponentSource(
  componentId: string,
  folder: "components" | "extras" = "components",
): Promise<SourceFile[]> {
  const componentDirectory = path.join(sourceDirectory, folder, componentId);

  const fileNames = (await readdir(componentDirectory))
    .filter((fileName) => fileName !== "index.ts")
    .sort((a, b) => Number(a.endsWith(".css")) - Number(b.endsWith(".css")));

  return Promise.all(
    fileNames.map(async (fileName) => ({
      name: fileName,
      code: await readFile(path.join(componentDirectory, fileName), "utf8"),
    })),
  );
}
