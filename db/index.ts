import "server-only";

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

let instance: ReturnType<typeof createDb> | undefined;

function createDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL 환경 변수가 설정되지 않았습니다 (.env 확인).");
  }
  // Supabase transaction-mode pooler는 prepared statement를 지원하지 않는다.
  const client = postgres(connectionString, { prepare: false });
  return drizzle(client, { schema });
}

// 처음 쿼리할 때 연결을 만든다. 모듈을 불러오기만 하는 빌드 단계에서는
// DATABASE_URL이 없어도 실패하지 않는다.
export function getDb() {
  instance ??= createDb();
  return instance;
}
