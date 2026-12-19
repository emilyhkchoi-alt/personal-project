import { NextResponse, type NextRequest } from "next/server";
import { checkAdminAuth } from "@/lib/admin-auth";

// /news-input 이하 모든 요청에 Basic 인증을 건다.
// 서버 액션은 다른 경로로도 호출될 수 있으므로 news-input/actions.ts에서도 따로 확인한다.
export function proxy(request: NextRequest) {
  const result = checkAdminAuth(request.headers.get("authorization"));
  if (result === "ok") return NextResponse.next();

  if (result === "not-configured") {
    console.error("인증 설정 누락: ADMIN_USER, ADMIN_PASSWORD 환경 변수를 확인하세요.");
    return new NextResponse("인증이 설정되지 않았습니다.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  return new NextResponse("인증이 필요합니다.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="news-input", charset="UTF-8"',
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

export const config = {
  matcher: "/news-input/:path*",
};
