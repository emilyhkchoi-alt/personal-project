import { defineConfig } from "drizzle-kit";

// drizzle-kit 명령(generate, migrate, push, studio)에 쓰는 설정.
// drizzle-kit은 .env를 자동으로 읽지 않으므로 Node 내장 기능으로 불러온다.
// (.env가 없어도 generate는 되도록 파일이 있을 때만 읽는다.)
try {
  process.loadEnvFile(".env");
} catch {}

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
