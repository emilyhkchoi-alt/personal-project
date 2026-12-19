import Link from "next/link";
import { Suspense } from "react";
import { formatDate, getNews } from "@/lib/news";

// "**마시모** 특허" → 굵은 글씨와 일반 글씨로 나눠 보여줍니다.
function Line({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
          <strong key={i} className="font-bold text-white">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

async function NewsList() {
  const news = await getNews();

  return news.map((item) => (
    <article key={item.id}>
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="font-bold text-sky-400 underline underline-offset-2 hover:text-sky-300"
      >
        {item.headline}
      </a>
      <p className="text-zinc-400">
        {item.source}, {formatDate(item.date)}
      </p>
      <ul className="mt-4 space-y-0.5 text-zinc-200">
        {item.summary.map((line, i) => (
          <li key={i}>
            •<Line text={line} />
          </li>
        ))}
      </ul>
    </article>
  ));
}

export default function Home() {
  return (
    <main className="flex-1 bg-black text-white">
      <nav className="flex justify-end px-6 py-4">
        <Link
          href="/news-input"
          className="rounded-md border border-zinc-700 px-4 py-1.5 text-sm text-zinc-300 hover:border-white hover:text-white"
        >
          시장뉴스 입력
        </Link>
      </nav>

      <section className="flex min-h-[60vh] items-center justify-center px-6">
        <h1 className="text-center text-5xl font-semibold tracking-tight sm:text-7xl">
          market insight in you
        </h1>
      </section>

      <section className="mx-auto max-w-3xl space-y-10 px-6 pb-24 text-[17px] leading-relaxed">
        <Suspense>
          <NewsList />
        </Suspense>
      </section>
    </main>
  );
}
