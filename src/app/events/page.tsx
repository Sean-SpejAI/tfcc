import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, MapPin, ExternalLink } from "lucide-react";
import { SITE } from "@/data/site";
import { REGULAR_GATHERINGS, SEASONAL_HIGHLIGHTS } from "@/data/events";

export const metadata: Metadata = {
  title: "Events & Calendar",
  description:
    "Weekly worship, Y&Y Bible Study, Men of Fire, Adult Choir, Stark County Community Lenten Services, Vacation Bible School, Trunk-or-Treat, and Christmas Eve.",
};

export default function EventsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-paper pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-line/70">
        <div className="max-w-[1240px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="eyebrow eyebrow-crimson">Events &amp; Calendar</p>
            <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] text-ink">
              Life together at <em className="italic text-crimson">Toulon FCC.</em>
            </h1>
            <p className="text-lg sm:text-xl text-soft leading-relaxed max-w-2xl">
              From Sunday morning worship and weekly Bible studies to town-wide
              VBS, Lenten soup suppers, and Christmas Eve candlelight services,
              here’s what’s happening in our church family.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-primary text-sm sm:text-base px-6 py-3"
            >
              Latest Updates on Facebook
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Weekly & Regular Gatherings */}
      <section className="bg-cream py-16 sm:py-22 border-b border-line/70">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="space-y-2 mb-10">
            <p className="eyebrow eyebrow-crimson">Regular Rhythm</p>
            <h2 className="font-display text-3xl sm:text-5xl text-ink">
              Weekly &amp; ongoing gatherings.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REGULAR_GATHERINGS.map((ev) => (
              <div
                key={ev.id}
                className="rounded-2xl bg-paper border border-line p-6 sm:p-7 space-y-3"
              >
                <span className="inline-block rounded-full bg-crimson-tint text-crimson text-xs font-bold uppercase tracking-wider px-3 py-1">
                  {ev.badge}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-ink">
                  {ev.title}
                </h3>
                <div className="space-y-1.5 text-sm font-medium text-ink/85">
                  <p className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-crimson shrink-0 mt-0.5" />
                    <span>{ev.when}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-crimson shrink-0 mt-0.5" />
                    <span>{ev.where}</span>
                  </p>
                </div>
                <p className="text-soft text-base leading-relaxed pt-1">
                  {ev.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal & Annual Community Highlights */}
      <section className="bg-stone py-16 sm:py-22">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="eyebrow eyebrow-crimson">Through the Year</p>
            <h2 className="font-display text-3xl sm:text-5xl text-ink">
              Seasonal &amp; community traditions.
            </h2>
            <p className="text-soft text-base">
              Cherished moments where our church partners with neighboring
              churches and families across Toulon and Stark County.
            </p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {SEASONAL_HIGHLIGHTS.map((ev) => (
              <div
                key={ev.id}
                className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start"
              >
                <div className="lg:col-span-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] uppercase text-crimson">
                    <Calendar className="w-3.5 h-3.5" />
                    {ev.badge}
                  </span>
                  <p className="text-sm text-soft mt-1">{ev.when}</p>
                </div>
                <div className="lg:col-span-9 space-y-2">
                  <h3 className="font-display text-2xl sm:text-3xl text-ink">
                    {ev.title}
                  </h3>
                  <p className="text-sm font-medium text-ink/80">{ev.where}</p>
                  <p className="text-soft text-base leading-relaxed">
                    {ev.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-cream border border-line p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <h3 className="font-display text-2xl text-ink">
                Want exact week-by-week reminders or weather notices?
              </h3>
              <p className="text-soft text-base">
                Follow our Facebook page for weekly schedule posts, or reach out
                to the church office at {SITE.phone}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-primary text-sm px-5 py-2.5"
              >
                Follow on Facebook
                <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                href="/contact"
                className="btn-pill btn-outline-ink text-sm px-5 py-2.5"
              >
                Contact Office
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
