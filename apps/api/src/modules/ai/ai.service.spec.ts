import { describe, it, expect, vi } from "vitest";
import { AiService } from "./ai.service";
import type { AiProvider, AiProviderName } from "./interfaces/ai-provider.interface";

function makeProvider(name: AiProviderName, configured: boolean, content = "{}"): AiProvider {
  return {
    name,
    defaultModel: `${name}-test`,
    isConfigured: () => configured,
    complete: vi.fn(async () => ({ provider: name, model: `${name}-test`, content })),
  };
}

// Minimal ConfigService stub — only `get` is used by AiService.
const config = (defaultProvider: AiProviderName) =>
  ({ get: (key: string) => (key === "ai.defaultProvider" ? defaultProvider : undefined) }) as any;

describe("AiService", () => {
  it("falls back to a heuristic mock review when no provider is configured", async () => {
    const svc = new AiService([makeProvider("gemini", false)], config("gemini"));
    const review = (await svc.reviewCode(`const q = "SELECT * FROM t WHERE id=" + id;`, "ts")) as any;
    expect(review.mocked).toBe(true);
    expect(review.findings.some((f: any) => f.category === "security")).toBe(true);
  });

  it("uses a real provider when one is configured", async () => {
    const provider = makeProvider("gemini", true, '{"score":91,"summary":"clean","findings":[]}');
    const svc = new AiService([provider], config("gemini"));
    const review = (await svc.reviewCode("const a = 1;", "ts")) as any;
    expect(provider.complete).toHaveBeenCalledOnce();
    expect(review.score).toBe(91);
  });

  it("routes to the default provider when the preferred one is unconfigured", async () => {
    const gemini = makeProvider("gemini", true, '{"ok":true}');
    const openai = makeProvider("openai", false);
    const svc = new AiService([gemini, openai], config("gemini"));
    const res = await svc.complete([{ role: "user", content: "hi" }], { provider: "openai" });
    expect(res.provider).toBe("gemini"); // fell back to configured default
  });

  it("reports configuration state correctly", () => {
    expect(new AiService([makeProvider("gemini", false)], config("gemini")).isConfigured()).toBe(false);
    expect(new AiService([makeProvider("claude", true)], config("claude")).isConfigured()).toBe(true);
  });
});
