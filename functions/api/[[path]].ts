// Every /api/* request goes to one handler; the logic and its tests live in src/server/api.ts.
import { handle, type Env } from "../../src/server/api.js";

export const onRequest = (ctx: { request: Request; env: Env }) => handle(ctx.request, ctx.env);
