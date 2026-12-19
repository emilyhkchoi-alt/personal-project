import "server-only";

import { desc } from "drizzle-orm";
import { connection } from "next/server";
import { getDb } from "@/db";
import { news, type NewNewsItem, type NewsItem } from "@/db/schema";

export type { NewsItem };

// 요청마다 DB에서 새로 읽어 최신 날짜 순으로 돌려줍니다.
// 같은 날짜라면 나중에 입력한 뉴스가 위에 옵니다.
export async function getNews(): Promise<NewsItem[]> {
  await connection();
  return getDb().select().from(news).orderBy(desc(news.date), desc(news.createdAt));
}

export async function insertNews(item: NewNewsItem): Promise<void> {
  await getDb().insert(news).values(item);
}

// "2026-12-14" → "12월 14일"
export function formatDate(date: string): string {
  const [, m, d] = date.split("-").map(Number);
  return `${m}월 ${d}일`;
}
