"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { checkAdminAuth } from "@/lib/admin-auth";
import { insertNews } from "@/lib/news";

export type FormState = { error?: string };

export async function addNews(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  // 서버 액션은 /news-input 밖의 경로로도 POST할 수 있어 proxy 인증만으로는 막히지 않는다.
  // 그래서 여기서 Authorization 헤더를 다시 확인한다.
  const authorization = (await headers()).get("authorization");
  if (checkAdminAuth(authorization) !== "ok") {
    return { error: "로그인이 필요합니다. 페이지를 새로고침해 다시 로그인해 주세요." };
  }

  const headline = String(formData.get("headline") ?? "").trim();
  const url = String(formData.get("url") ?? "").trim() || "#";
  const source = String(formData.get("source") ?? "").trim();
  const date = String(formData.get("date") ?? "").trim();
  const summary = String(formData.get("summary") ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/^[•\-*]\s*(?!\*)/, "").trim())
    .filter(Boolean);

  if (!headline || !source || !date) {
    return { error: "헤드라인, 출처, 날짜를 모두 입력해 주세요." };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { error: "날짜 형식이 올바르지 않아요." };
  }
  if (url !== "#" && !/^https?:\/\//i.test(url)) {
    return { error: "기사 링크는 http:// 또는 https:// 로 시작해야 해요." };
  }
  if (summary.length < 2 || summary.length > 3) {
    return { error: "요약은 2~3줄로 입력해 주세요. (한 줄에 한 문장)" };
  }

  try {
    await insertNews({ headline, url, source, date, summary });
  } catch (error) {
    console.error("뉴스 저장 실패:", error);
    return { error: "저장하지 못했어요. 잠시 후 다시 시도해 주세요." };
  }

  revalidatePath("/");
  redirect("/");
}
