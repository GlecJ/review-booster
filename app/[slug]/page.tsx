"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { getClientBySlug } from "../lib/clients";

type Mode = "emotion" | "review" | "feedback" | "thanks";

export default function Page() {
  const params = useParams();
  const slug = params.slug as string;
  const client = getClientBySlug(slug);

  const [mode, setMode] = useState<Mode>("emotion");
  const [feedback, setFeedback] = useState("");

  if (!client) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f1e8] p-6 text-stone-950">
        <div className="max-w-md rounded-3xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-semibold">Page not found</h1>
          <p className="mt-3 text-stone-600">
            This review page does not exist yet.
          </p>
        </div>
      </main>
    );
  }

function openGoogleReview() {
  if (!client) return;

  window.open(client.googleReviewUrl, "_blank", "noopener,noreferrer");
}

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f1e8] text-stone-950">
      <section className="relative flex min-h-screen items-center justify-center px-5 py-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.24),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(120,113,108,0.18),_transparent_30%)]" />
        <div className="absolute left-1/2 top-10 h-28 w-28 -translate-x-1/2 rounded-full bg-amber-200/40 blur-3xl" />

        <div className="relative w-full max-w-[440px]">
          <div className="mb-5 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-stone-500">
              {client.businessName}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
              Thanks for coming in.
            </h1>
            <p className="mx-auto mt-3 max-w-sm text-base leading-7 text-stone-600">
              We hope you left feeling looked after. Could you tell us how your
              visit went?
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-3 shadow-[0_24px_80px_rgba(68,64,60,0.16)] backdrop-blur">
            {mode === "emotion" && (
              <div className="space-y-3">
                <div className="rounded-[1.5rem] bg-stone-950 px-5 py-6 text-white">
                  <p className="text-sm text-white/60">One quick question</p>
                  <h2 className="mt-2 text-2xl font-semibold leading-tight">
                    Were you happy with your visit to {client.shortName}?
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setMode("review")}
                  className="group flex w-full items-center justify-between rounded-2xl bg-amber-200 px-5 py-4 text-left font-semibold text-stone-950 transition hover:bg-amber-300"
                >
                  <span>Yes, I was happy</span>
                  <span className="transition group-hover:translate-x-1">→</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMode("feedback")}
                  className="flex w-full items-center justify-between rounded-2xl border border-stone-200 bg-white px-5 py-4 text-left font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-50"
                >
                  <span>It was okay</span>
                  <span>→</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMode("feedback")}
                  className="flex w-full items-center justify-between rounded-2xl border border-stone-200 bg-white px-5 py-4 text-left font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-50"
                >
                  <span>No, something was wrong</span>
                  <span>→</span>
                </button>

                <p className="px-2 pt-2 text-center text-xs leading-5 text-stone-500">
                  Your answer helps the team keep improving the experience.
                </p>
              </div>
            )}

            {mode === "review" && (
              <div className="space-y-5 rounded-[1.7rem] bg-white px-5 py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-2xl">
                  ★
                </div>

                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    That means a lot. Thank you.
                  </h2>
                  <p className="mt-3 text-base leading-7 text-stone-600">
                    If you have 30 seconds, a Google review helps other people
                    in {client.city} find a {client.serviceLabel} they can trust.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openGoogleReview}
                  className="w-full rounded-2xl bg-stone-950 px-5 py-4 font-semibold text-white transition hover:bg-stone-800"
                >
                  Leave a Google review
                </button>

                <button
                  type="button"
                  onClick={() => setMode("emotion")}
                  className="w-full rounded-2xl px-5 py-3 text-sm font-medium text-stone-500 transition hover:bg-stone-50 hover:text-stone-700"
                >
                  Go back
                </button>
              </div>
            )}

            {mode === "feedback" && (
              <div className="space-y-5 rounded-[1.7rem] bg-white px-5 py-6">
                <div>
                  <p className="text-sm font-medium text-amber-700">
                    Private feedback
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                    Tell us what could have been better.
                  </h2>
                  <p className="mt-3 text-base leading-7 text-stone-600">
                    This goes privately to the team, so they can understand what
                    happened and put it right.
                  </p>
                </div>

                <textarea
                  value={feedback}
                  onChange={(event) => setFeedback(event.target.value)}
                  placeholder="Write your feedback here..."
                  rows={6}
                  className="w-full resize-none rounded-2xl border border-stone-200 bg-stone-50 px-4 py-4 text-base leading-6 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-amber-300 focus:bg-white focus:ring-4 focus:ring-amber-100"
                />

                <button
                  type="button"
                  disabled={!feedback.trim()}
                  onClick={() => setMode("thanks")}
                  className="w-full rounded-2xl bg-stone-950 px-5 py-4 font-semibold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-400"
                >
                  Send private feedback
                </button>

                <button
                  type="button"
                  onClick={() => setMode("emotion")}
                  className="w-full rounded-2xl px-5 py-3 text-sm font-medium text-stone-500 transition hover:bg-stone-50 hover:text-stone-700"
                >
                  Go back
                </button>
              </div>
            )}

            {mode === "thanks" && (
              <div className="space-y-5 rounded-[1.7rem] bg-white px-5 py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-700">
                  ✓
                </div>

                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">
                    Thank you for telling us.
                  </h2>
                  <p className="mt-3 text-base leading-7 text-stone-600">
                    We appreciate you taking the time. Your feedback helps{" "}
                    {client.shortName} give every visitor a better experience.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setFeedback("");
                    setMode("emotion");
                  }}
                  className="w-full rounded-2xl bg-stone-950 px-5 py-4 font-semibold text-white transition hover:bg-stone-800"
                >
                  Done
                </button>
              </div>
            )}
          </div>

          <p className="mx-auto mt-5 max-w-sm text-center text-xs leading-5 text-stone-500">
            Built to help local businesses collect honest feedback and make it
            easier for happy customers to share their experience.
          </p>
        </div>
      </section>
    </main>
  );
}
