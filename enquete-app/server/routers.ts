import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { getAllVotos, incrementarVoto, initializeVotos } from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  votos: router({
    list: publicProcedure.query(async () => {
      return await getAllVotos();
    }),
    vote: publicProcedure
      .input(z.object({ opcaoNome: z.string() }))
      .mutation(async ({ input }) => {
        const result = await incrementarVoto(input.opcaoNome);
        if (!result) {
          throw new Error("Falha ao registrar voto");
        }
        return result;
      }),
    initialize: publicProcedure.mutation(async () => {
      await initializeVotos();
      return { success: true };
    }),
  }),
});

export type AppRouter = typeof appRouter;
