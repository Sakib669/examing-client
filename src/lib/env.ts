import { z } from "zod";

const envSchema = z.object({
  ENVIRONMENT: z.enum(["development", "production"]).default("development"),
  API_BASE_URL: z.string().url(),
});

export type Env = z.infer<typeof envSchema>;

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const problems = parsed.error.issues
    .map((issue) => `${issue.path.join(".") || "env"}: ${issue.message}`)
    .join("; ");
  throw new Error(`Invalid environment variables: ${problems}`);
}

export const env: Env = parsed.data;
