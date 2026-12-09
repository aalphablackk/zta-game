import { describe, expect, it } from "vitest";
import { PROJECT_NAME, PROJECT_STATUS } from "../src/lib/project";
describe("project foundation", () => {
  it("exposes the canonical project identity", () => { expect(PROJECT_NAME).toBe("ZTA — Zero to Alpha"); });
  it("starts in foundation status before gameplay systems exist", () => { expect(PROJECT_STATUS).toBe("foundation"); });
});
