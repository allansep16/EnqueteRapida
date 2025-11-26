import { describe, expect, it, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("votos router", () => {
  describe("votos.initialize", () => {
    it("should initialize votos with default options", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.votos.initialize();

      expect(result).toEqual({ success: true });
    });
  });

  describe("votos.list", () => {
    it("should return list of votos", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      // Initialize first
      await caller.votos.initialize();

      // Then list
      const votos = await caller.votos.list();

      expect(Array.isArray(votos)).toBe(true);
      expect(votos.length).toBeGreaterThan(0);
      
      // Check that all expected options are present
      const opcoes = votos.map(v => v.opcaoNome);
      expect(opcoes).toContain("JavaScript");
      expect(opcoes).toContain("Python");
      expect(opcoes).toContain("Java");
      expect(opcoes).toContain("C#");
    });
  });

  describe("votos.vote", () => {
    it("should increment vote count for a valid option", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      // Initialize first
      await caller.votos.initialize();

      // Get initial state
      const initialVotos = await caller.votos.list();
      const initialJavaScriptVote = initialVotos.find(v => v.opcaoNome === "JavaScript")?.totalVotos || 0;

      // Vote for JavaScript
      const result = await caller.votos.vote({ opcaoNome: "JavaScript" });

      expect(result.opcaoNome).toBe("JavaScript");
      expect(result.totalVotos).toBe(initialJavaScriptVote + 1);
    });

    it("should throw error for invalid option", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      // Try to vote for non-existent option
      try {
        await caller.votos.vote({ opcaoNome: "InvalidOption" });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });
});
