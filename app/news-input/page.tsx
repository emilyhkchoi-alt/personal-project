import type { Metadata } from "next";
import Link from "next/link";
import { NewsForm } from "./news-form";

export const metadata: Metadata = {
  title: "시장뉴스 입력",
};

export default function NewsInputPage() {
  return (
    <main className="flex-1 bg-black px-6 py-12 text-white">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm text-zinc-400 hover:text-white">
          ← 메인으로
        </Link>
        <h1 className="mt-4 mb-8 text-3xl font-semibold">시장뉴스 입력</h1>
        <NewsForm />
      </div>
    </main>
  );
}
