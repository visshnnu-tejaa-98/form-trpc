import { z } from "zod";

const envSchema = z.object({
  JWT_ACCESS_TOKEN_SECRET: z.string().describe("secret key for jwt access token"),
  JWT_REFRESH_TOKEN_SECRET: z.string().describe("secret key for jwt refresh token"),
});

function createEnv(env: NodeJS.ProcessEnv) {
  const safeParseResult = envSchema.safeParse(env);
  if (!safeParseResult.success) throw new Error(safeParseResult.error.message);
  return safeParseResult.data;
}

export const env = createEnv(process.env);
