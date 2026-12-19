"use server";

import { writeFile } from "node:fs/promises";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { NEWS_FILE, readNewsFile, type NewsItem } from "@/lib/news";

export type FormState = { error?: string };

// 로컬 개발용입니다. 인터넷에 배포한다면 여기서 로그인 확인이 필요합니다.
export async function addNews(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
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

  const items = await readNewsFile();
  const item: NewsItem = {
    id: `${date}-${Date.now()}`,
    headline,
    url,
    source,
    date,
    summary,
  };
  items.push(item);
  await writeFile(NEWS_FILE, JSON.stringify(items, null, 2) + "\n", "utf8");

  revalidatePath("/");
  redirect("/");
}
