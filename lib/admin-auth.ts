import { createHash, timingSafeEqual } from "node:crypto";

// 뉴스 입력 페이지(/news-input) Basic 인증. proxy.ts와 서버 액션이 함께 쓴다.
// 필요한 환경 변수: ADMIN_USER, ADMIN_PASSWORD
// (proxy에서도 불러오므로 "server-only"를 붙이지 않는다.)

export type AdminAuthResult = "ok" | "unauthorized" | "not-configured";

// 길이가 달라도 시간 차이로 정보가 새지 않도록 해시로 길이를 맞춘 뒤 비교한다.
function safeEqual(a: string, b: string) {
  const hashA = createHash("sha256").update(a).digest();
  const hashB = createHash("sha256").update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

export function checkAdminAuth(
  authorization: string | null | undefined,
): AdminAuthResult {
  const user = process.env.ADMIN_USER;
  const password = process.env.ADMIN_PASSWORD;
  // 설정이 빠져 있으면 열어 두지 않고 막는다.
  if (!user || !password) return "not-configured";

  if (!authorization?.startsWith("Basic ")) return "unauthorized";

  const decoded = Buffer.from(authorization.slice(6), "base64").toString("utf8");
  const separator = decoded.indexOf(":");
  if (separator === -1) return "unauthorized";

  const userOk = safeEqual(decoded.slice(0, separator), user);
  const passwordOk = safeEqual(decoded.slice(separator + 1), password);
  return userOk && passwordOk ? "ok" : "unauthorized";
}
