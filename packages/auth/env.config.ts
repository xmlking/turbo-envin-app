import { preset as db } from "@repo/db/env.config";
import { NodeEnv } from "@repo/utils/constants";
import { defineEnv } from "envin";
import { type Preset } from "envin/types";
import { z } from "zod";

export const preset = {
  client: {
    // Better Auth URL (client-side)
    NEXT_PUBLIC_BETTER_AUTH_URL: z.url(),
  },
  clientPrefix: "NEXT_PUBLIC_",
  extends: [db],
  id: "auth",
  server: {
    BETTER_AUTH_SECRET: z.string().min(32),
    BETTER_AUTH_URL: z.url(),
    CORS_ORIGIN: z.url(),
  },
  shared: {
    NODE_ENV: z.enum(NodeEnv).default(NodeEnv.DEVELOPMENT),
  },
} as const satisfies Preset;

export default defineEnv({
  ...preset,
  env: {
    ...process.env,
    NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
    NEXT_PUBLIC_BETTER_AUTH_URL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
    NEXT_PUBLIC_PRODUCT_NAME: process.env.NEXT_PUBLIC_PRODUCT_NAME,
    NODE_ENV: process.env.NODE_ENV,
  },
  skip:
    (!!process.env.SKIP_ENV_VALIDATION &&
      ["1", "true"].includes(process.env.SKIP_ENV_VALIDATION)) ||
    process.env.npm_lifecycle_event === "lint",
});
