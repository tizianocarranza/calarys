import { describe, expect, it } from "vitest";

import * as root from "./index";
import * as light from "./extras/light-source";

describe("package entry points", () => {
  it("keeps the light out of the root export", () => {
    expect(root).toHaveProperty("ThinkingIndicator");
    expect(root).not.toHaveProperty("LightSource");
    expect(root).not.toHaveProperty("useLight");
  });

  it("exports the light from its own entry", () => {
    expect(light).toHaveProperty("LightSource");
    expect(light).toHaveProperty("useLight");
  });
});
