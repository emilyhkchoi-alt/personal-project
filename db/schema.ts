import { date, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

// 시장뉴스 한 건. 입력 폼은 app/news-input/news-form.tsx에 있다.
export const news = pgTable("news", {
  id: serial("id").primaryKey(),
  headline: text("headline").notNull(),
  url: text("url").notNull(),
  source: text("source").notNull(),
  date: date("date", { mode: "string" }).notNull(), // YYYY-MM-DD
  summary: text("summary").array().notNull(), // 2~3줄, **굵게** 표기 가능
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type NewsItem = typeof news.$inferSelect;
export type NewNewsItem = typeof news.$inferInsert;
