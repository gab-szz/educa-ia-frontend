import { z } from "zod";

const envSchema = z.object({
  VITE_API_BASE_URL: z.string().url("URL da API deve ser válida"),
  VITE_API_TIMEOUT: z.string().transform((val) => {
    const num = parseInt(val, 10);
    if (isNaN(num) || num <= 0) {
      throw new Error("VITE_API_TIMEOUT deve ser um número positivo");
    }
    return num;
  }),
  VITE_APP_NAME: z.string().min(1, "Nome da aplicação é obrigatório"),
  VITE_APP_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
});

function validateEnv() {
  try {
    const env = envSchema.parse({
      VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
      VITE_API_TIMEOUT: import.meta.env.VITE_API_TIMEOUT,
      VITE_APP_NAME: import.meta.env.VITE_APP_NAME,
      VITE_APP_ENV: import.meta.env.VITE_APP_ENV,
    });
    return env;
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error("❌ Erro nas variáveis de ambiente:");
      error.issues.forEach((issue) => {
        console.error(`  - ${issue.path.join(".")}: ${issue.message}`);
      });
      throw new Error("Configuração inválida. Verifique o arquivo .env");
    }
    throw error;
  }
}

export const env = validateEnv();

export const config = {
  api: {
    baseURL: env.VITE_API_BASE_URL,
    timeout: env.VITE_API_TIMEOUT,
  },
  app: {
    name: env.VITE_APP_NAME,
    environment: env.VITE_APP_ENV,
    isDevelopment: env.VITE_APP_ENV === "development",
    isProduction: env.VITE_APP_ENV === "production",
  },
};
