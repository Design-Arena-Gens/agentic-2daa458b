"use client";

import { FormEvent, useMemo, useState } from "react";
import { generateStrategy } from "@/lib/generator";
import type { StrategyOutput } from "@/lib/generator";

export default function Home() {
  const [niche, setNiche] = useState("YouTube AI productivity creators");
  const [result, setResult] = useState<StrategyOutput | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;

    setLoading(true);
    window.setTimeout(() => {
      setResult(generateStrategy(niche));
      setLoading(false);
    }, 320);
  };

  const headline = useMemo(() => {
    if (!result) {
      return "Suno creator squad, ready ho jao — ek click mein poora viral game plan!";
    }
    const firstTrend = result.trends[0];
    return `Boom! ${firstTrend.viralityScore}% virality potential pe focus karo — abhi ka sabse tez angle hai ${firstTrend.angle}.`;
  }, [result]);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-24 pt-16 md:px-10 lg:px-12">
        <header className="flex flex-col gap-6 border-b border-white/10 pb-10">
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.4em] text-emerald-400/80">
              Agentic Creator Stack
            </span>
            <h1 className="text-3xl font-semibold leading-snug text-white sm:text-4xl">
              AI automation agent jo aapke YouTube content ko supercharge kare.
            </h1>
            <p className="max-w-2xl text-balance text-sm text-neutral-300 sm:text-base">
              Trending topic finder, virality scorecard, SEO titles, Hooks, scripts,
              visuals, voiceover aur automation workflows — sab kuch ek jagah.
              Hinglish output, Shorts-first vibes.
            </p>
          </div>

          <form
            onSubmit={handleGenerate}
            className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-neutral-900/60 p-6 shadow-xl shadow-emerald-500/10 backdrop-blur"
          >
            <label className="text-sm font-medium text-neutral-200">
              Apna niche ya target audience batao
              <input
                value={niche}
                onChange={(event) => setNiche(event.target.value)}
                placeholder="Example: Budget tech reviews for Indian students"
                className="mt-2 w-full rounded-xl border border-white/10 bg-neutral-950 px-4 py-3 text-base text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30"
                required
              />
            </label>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-400 px-6 py-3 text-base font-semibold text-neutral-950 transition hover:bg-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 sm:w-fit"
            >
              {loading ? "Agent kaafi tez soch raha hai…" : "Generate karo full content blueprint"}
            </button>
          </form>

          <p className="text-base text-emerald-300 sm:text-lg">{headline}</p>
        </header>

        {result && (
          <main className="flex flex-col gap-10">
            <section className="grid gap-6 md:grid-cols-2">
              {result.trends.map((trend) => (
                <div
                  key={trend.topic}
                  className="rounded-2xl border border-white/10 bg-neutral-900/80 p-5 shadow-inner shadow-black/50"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
                    Trending Pulse
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{trend.topic}</h3>
                  <p className="mt-3 text-sm text-neutral-300">
                    Virality Score:{" "}
                    <span className="font-semibold text-emerald-300">
                      {trend.viralityScore}/100
                    </span>
                  </p>
                  <p className="mt-2 text-sm text-neutral-300">
                    Angle: <span className="font-semibold text-white">{trend.angle}</span>
                  </p>
                  <p className="mt-2 text-sm text-neutral-400">
                    Kyun chalega: {trend.why}
                  </p>
                </div>
              ))}
            </section>

            <section className="flex flex-col gap-6">
              <h2 className="text-2xl font-semibold text-white">Triple viral drop:</h2>
              <p className="text-sm text-neutral-300">
                Har block mein 3x variations so aap test kar sako titles, hooks, scripts,
                CTAs easily. Copy ready, paste ready.
              </p>

              <div className="flex flex-col gap-6">
                {result.variants.map((variant) => (
                  <article
                    key={variant.id}
                    className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-900/90 via-neutral-950 to-neutral-900/70 p-6 shadow-lg shadow-emerald-500/10"
                  >
                    <div className="flex flex-col gap-2">
                      <p className="text-xs uppercase tracking-[0.25em] text-emerald-300">
                        Variation {Number(variant.id) + 1}
                      </p>
                      <h3 className="text-xl font-semibold text-white">
                        Viral Mix {Number(variant.id) + 1}
                      </h3>
                      <p className="text-sm text-neutral-400">
                        Rapid fire testing ke liye triple stack ready hai.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-3">
                        <h4 className="font-semibold text-emerald-200">├─ Topic / Idea</h4>
                        <ul className="space-y-2 text-sm text-neutral-200">
                          {variant.topicIdea.map((idea) => (
                            <li key={idea} className="rounded-lg bg-white/5 px-3 py-2">
                              {idea}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col gap-3">
                        <h4 className="font-semibold text-emerald-200">├─ Titles (SEO)</h4>
                        <ul className="space-y-2 text-sm text-neutral-200">
                          {variant.titles.map((title) => (
                            <li key={title} className="rounded-lg bg-white/5 px-3 py-2">
                              {title}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-3">
                        <h4 className="font-semibold text-emerald-200">├─ Hook</h4>
                        <ul className="space-y-2 text-sm text-neutral-100">
                          {variant.hooks.map((hook) => (
                            <li key={hook} className="rounded-lg border border-white/10 px-3 py-2">
                              {hook}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col gap-3">
                        <h4 className="font-semibold text-emerald-200">├─ CTA</h4>
                        <ul className="space-y-2 text-sm text-neutral-100">
                          {variant.ctas.map((cta) => (
                            <li key={cta} className="rounded-lg border border-emerald-400/20 px-3 py-2">
                              {cta}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h4 className="font-semibold text-emerald-200">├─ Script</h4>
                      <div className="grid gap-3 lg:grid-cols-3">
                        {variant.scripts.map((script, scriptIndex) => (
                          <div
                            key={scriptIndex}
                            className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-4"
                          >
                            <span className="text-xs font-semibold uppercase tracking-widest text-neutral-300">
                              Option {scriptIndex + 1}
                            </span>
                            <p className="text-sm font-semibold text-white">Short-form</p>
                            <p className="text-sm text-neutral-200">{script.shortForm}</p>
                            <p className="text-sm font-semibold text-white">Long-form</p>
                            <p className="text-sm text-neutral-200">{script.longForm}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="flex flex-col gap-3">
                        <h4 className="font-semibold text-emerald-200">├─ Visual Plan</h4>
                        <ul className="space-y-2 text-sm text-neutral-200">
                          {variant.visualPlan.map((visual) => (
                            <li key={visual} className="rounded-lg bg-white/5 px-3 py-2">
                              {visual}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-col gap-3">
                        <h4 className="font-semibold text-emerald-200">├─ Voiceover</h4>
                        <ul className="space-y-2 text-sm text-neutral-200">
                          {variant.voiceover.map((line) => (
                            <li key={line} className="rounded-lg bg-white/5 px-3 py-2">
                              {line}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="flex flex-col gap-3">
                        <h4 className="font-semibold text-emerald-200">├─ Tags + Hashtags</h4>
                        <div className="flex flex-wrap gap-2 text-sm text-neutral-900">
                          {variant.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-emerald-300/90 px-3 py-1 font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                          {variant.hashtags.map((hash) => (
                            <span
                              key={hash}
                              className="rounded-full border border-emerald-400/40 px-3 py-1 text-neutral-200"
                            >
                              {hash}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col gap-3">
                        <h4 className="font-semibold text-emerald-200">├─ Posting Strategy</h4>
                        <ul className="space-y-2 text-sm text-neutral-200">
                          {variant.postingStrategy.map((tip) => (
                            <li key={tip} className="rounded-lg bg-white/5 px-3 py-2">
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h4 className="font-semibold text-emerald-200">├─ Tools for automation</h4>
                      <div className="flex flex-wrap gap-2 text-sm text-neutral-200">
                        {variant.automationTools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-white/10 bg-neutral-900 px-3 py-1"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-neutral-900/60 p-6">
              <h2 className="text-xl font-semibold text-white">Weekly Uploading Schedule</h2>
              <p className="mt-2 text-sm text-neutral-300">
                Iss cadence se Shorts + Long-form dono consistent aur automated rahenge.
              </p>
              <ul className="mt-4 grid gap-3 text-sm text-neutral-200 sm:grid-cols-2">
                {result.schedule.map((item) => (
                  <li key={item} className="rounded-xl bg-white/5 px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </main>
        )}
      </div>
    </div>
  );
}
