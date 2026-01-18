// oxlint-disable sort-keys
import { NodeEnv } from "@repo/utils/constants";
import { defineEnv } from "envin";
import { vercel } from "envin/presets/zod";
import { z } from "zod";

export default defineEnv({
  extends: [vercel],
  shared: {
    ANALYZE: z.coerce.boolean().optional().default(false),
    NODE_ENV: z.enum(NodeEnv).default(NodeEnv.DEVELOPMENT),
  },

  /**
   * Specify your server-side environment variables schema here.
   * This way you can ensure the app isn't built with invalid env vars.
   */
  server: {
    BASE_URL: z.url(),
    PRODUCT_NAME: z.string(),
  },

  /**
   * Specify your client-side environment variables schema here.
   * For them to be exposed to the client, prefix them with `NEXT_PUBLIC_`.
   */
  clientPrefix: "NEXT_PUBLIC_",
  client: {
    NEXT_PUBLIC_BASE_URL: z.url(),
    NEXT_PUBLIC_PRODUCT_NAME: z.string(),
  },
  /**
   * Destructure all variables from `process.env` to make sure they aren't tree-shaken away.
   */
  env: {
    ...process.env,
    NODE_ENV: process.env.NODE_ENV,
    ANALYZE: process.env.ANALYZE,

    NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
    NEXT_PUBLIC_PRODUCT_NAME: process.env.NEXT_PUBLIC_PRODUCT_NAME,
  },
  skip:
    (!!process.env.SKIP_ENV_VALIDATION &&
      ["1", "true"].includes(process.env.SKIP_ENV_VALIDATION)) ||
    process.env.npm_lifecycle_event === "lint",
});
