import type { Metadata } from "next";
import Link from "next/link";
import { Play, ExternalLink, Lock, BookOpen, Clock } from "lucide-react";
import { SITE } from "@/data/site";
import {
  CURRENT_SERIES,
  RECENT_MESSAGES,
  SUNDAY_ORDER_OF_WORSHIP,
} from "@/data/messages";

export const metadata: Metadata = {
  title: "Watch & Messages",
  description:
    "Watch Sunday worship livestreams at 10:30 AM, catch up on Pastor Warton's recent sermon series, and view our typical Sunday Order of Worship.",
};

export default function MessagesPage() {
  return (
    <div>
      {/* Dark Featured Watch Hero */}
      <section className="bg-[#2b302c] text-white pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="max-w-[1240px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="eyebrow eyebrow-gold">Watch &amp; Messages</p>
            <h1 className="font-display text-4xl sm:text-6xl leading-[1.05]">
              Worship with us <em className="italic text-gold">online.</em>
            </h1>
            <p className="text-lg text-[#d8d6cf] leading-relaxed">
              Every Sunday morning at 10:30 AM we livestream our sanctuary
              worship service on Facebook—plus short weekly previews from Pastor
              Warton introducing each Sunday’s Scripture passage.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-primary text-base px-6 py-3"
              >
                <Play className="w-4 h-4 fill-current" />
                Watch Live on Facebook
              </a>
              <a
                href={SITE.facebookVideosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-outline-light text-base px-6 py-3"
              >
                Full Video Archive
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#323a34] border border-white/12 p-6 sm:p-8 space-y-4">
              <span className="inline-block rounded-full bg-gold text-[#1d211e] text-xs font-bold uppercase tracking-wider px-3 py-1">
                {CURRENT_SERIES.season}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-white">
                Current Series: “{CURRENT_SERIES.title}”
              </h2>
              <p className="text-[#d8d6cf] text-base leading-relaxed">
                {CURRENT_SERIES.description}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-sm text-[#b9bfb9]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-gold" />
                  Live Sundays ~10:25 AM
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-gold" />
                  Preached by Pastor Warton
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Services & Messages Grid */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="eyebrow eyebrow-crimson">Recent Broadcasts</p>
              <h2 className="font-display text-3xl sm:text-5xl text-ink">
                Catch up on recent Sundays.
              </h2>
            </div>
            <a
              href={SITE.facebookVideosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-crimson text-base"
            >
              Browse all videos on Facebook
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RECENT_MESSAGES.map((msg) => (
              <article
                key={msg.id}
                className="rounded-2xl bg-cream border border-line/80 p-6 flex flex-col justify-between shadow-xs hover:border-crimson/50 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold uppercase tracking-wider text-crimson">
                      {msg.series}
                    </span>
                    <span className="text-soft">{msg.date}</span>
                  </div>
                  <h3 className="font-display text-2xl text-ink leading-snug">
                    {msg.title}
                  </h3>
                  <p className="text-xs font-semibold text-soft uppercase tracking-wide">
                    {msg.scripture}
                  </p>
                  <p className="text-sm text-soft leading-relaxed">
                    {msg.summary}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-line/70 flex items-center justify-between gap-3">
                  <span className="text-xs text-soft font-medium">
                    {msg.duration}
                  </span>
                  <a
                    href={msg.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-crimson hover:underline underline-offset-4"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Watch
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Typical Order of Worship (Replacing the old public bulletin blog) */}
      <section
        id="order-of-worship"
        className="bg-stone py-16 sm:py-24 scroll-mt-24"
      >
        <div className="max-w-[1240px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <p className="eyebrow eyebrow-crimson">Sunday Bulletin</p>
            <h2 className="font-display text-3xl sm:text-5xl text-ink leading-[1.06]">
              {SUNDAY_ORDER_OF_WORSHIP.title}
            </h2>
            <p className="text-soft text-base leading-relaxed">
              {SUNDAY_ORDER_OF_WORSHIP.note}
            </p>
            <div className="rounded-xl bg-cream border border-line p-4 flex items-start gap-3 text-sm text-soft">
              <Lock className="w-4 h-4 text-crimson mt-0.5 shrink-0" />
              <span>
                Need prayer? Share a confidential request directly with Pastor
                Warton and our Deacons on our{" "}
                <Link
                  href="/contact#prayer"
                  className="text-ink font-semibold underline"
                >
                  Prayer &amp; Care page
                </Link>
                .
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-cream border border-line p-6 sm:p-8">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-crimson mb-4">
                {SUNDAY_ORDER_OF_WORSHIP.time}
              </p>
              <ol className="divide-y divide-line">
                {SUNDAY_ORDER_OF_WORSHIP.elements.map((el, i) => (
                  <li
                    key={el}
                    className="py-3.5 flex items-baseline gap-4 text-base text-ink"
                  >
                    <span className="font-display text-lg text-crimson w-6 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-medium">{el}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
