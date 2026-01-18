import type { Preset } from "envin/types";

import { NodeEnv } from "@repo/utils/constants";
import { defineEnv } from "envin";
import { z } from "zod";

export const preset = {
  id: "db",
  server: {
    DATABASE_URL: z.url(),
    SEED_EMAIL: z.string(),
    SEED_PASSWORD: z.string(),
  },
} as const satisfies Preset;

export default defineEnv({
  ...preset,
  shared: {
    NODE_ENV: z.enum(NodeEnv).default(NodeEnv.DEVELOPMENT),
  },
});
