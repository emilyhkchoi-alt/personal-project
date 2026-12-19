"use client";

import { useActionState } from "react";
import { addNews, type FormState } from "./actions";

const inputClass =
  "w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-white placeholder:text-zinc-500 focus:border-sky-400 focus:outline-none";

export function NewsForm() {
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    addNews,
    {},
  );

  return (
    <form action={formAction} className="space-y-5">
      <label className="block space-y-1.5">
        <span className="text-sm text-zinc-300">헤드라인 *</span>
        <input name="headline" required className={inputClass} />
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm text-zinc-300">기사 링크</span>
        <input
          name="url"
          type="url"
          placeholder="https://..."
          className={inputClass}
        />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-sm text-zinc-300">출처 *</span>
          <input
            name="source"
            required
            placeholder="예: 메디컬투데이"
            className={inputClass}
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm text-zinc-300">날짜 *</span>
          <input
            name="date"
            type="date"
            required
            className={`${inputClass} [color-scheme:dark]`}
          />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm text-zinc-300">요약 * (2~3줄, 한 줄에 한 문장)</span>
        <textarea
          name="summary"
          required
          rows={4}
          placeholder={
            "**한국벡크만쿨터**, 전해질검사시약 2등급 회수\n폐기·교체 안내"
          }
          className={inputClass}
        />
        <span className="block text-xs text-zinc-500">
          굵게 표시할 단어는 **단어** 처럼 별표 두 개로 감싸 주세요.
        </span>
      </label>

      {state.error && (
        <p role="alert" className="text-sm text-red-400">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-white px-5 py-2 font-semibold text-black hover:bg-zinc-200 disabled:opacity-50"
      >
        {pending ? "저장 중…" : "저장"}
      </button>
    </form>
  );
}
