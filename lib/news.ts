import { readFile } from "node:fs/promises";
import path from "node:path";
import { connection } from "next/server";

export type NewsItem = {
  id: string;
  headline: string;
  url: string;
  source: string;
  date: string; // YYYY-MM-DD
  summary: string[]; // 2~3줄, **굵게** 표기 가능
};

export const NEWS_FILE = path.join(process.cwd(), "data", "news.json");

export async function readNewsFile(): Promise<NewsItem[]> {
  const raw = await readFile(NEWS_FILE, "utf8");
  return JSON.parse(raw) as NewsItem[];
}

// 요청마다 파일을 새로 읽어 최신 날짜 순으로 돌려줍니다.
// (news.json을 직접 고쳐도 새로고침하면 바로 반영됩니다.)
export async function getNews(): Promise<NewsItem[]> {
  await connection();
  const items = await readNewsFile();
  return items.sort((a, b) => b.date.localeCompare(a.date));
}

// "2026-12-14" → "12월 14일"
export function formatDate(date: string): string {
  const [, m, d] = date.split("-").map(Number);
  return `${m}월 ${d}일`;
}
