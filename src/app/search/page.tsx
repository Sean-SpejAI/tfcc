"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search as SearchIcon, ArrowRight } from "lucide-react";
import { MINISTRIES } from "@/data/ministries";
import { RECENT_MESSAGES } from "@/data/messages";
import { REGULAR_GATHERINGS, SEASONAL_HIGHLIGHTS } from "@/data/events";
import { VISIT_FAQS } from "@/data/site";

interface SearchItem {
  title: string;
  category: string;
  description: string;
  href: string;
}

const STATIC_PAGES: SearchItem[] = [
  {
    title: "Plan Your Visit",
    category: "Page",
    description:
      "Sunday 10:30 AM service time, directions to 218 N. Henderson St, parking, what to wear, kids info, and FAQ.",
    href: "/visit",
  },
  {
    title: "Meet Pastor Warton Hertz de Oliveira",
    category: "About",
    description:
      "Learn about Pastor Warton's theological background, Barnabas Aid partnership, and ministry in Toulon.",
    href: "/about#pastor",
  },
  {
    title: "180-Year Heritage Timeline (1846–2026)",
    category: "About",
    description:
      "Founded Nov. 29, 1846 — Underground Railroad & abolitionist legacy, 1856 equal voting, 1914 brick sanctuary, ISHS Historic Church.",
    href: "/about#heritage",
  },
  {
    title: "What We Believe — Confession of Faith & Plymouth Covenant",
    category: "Beliefs",
    description:
      "Our Confession of Faith, Six Core Purposes, and historic Mayflower/Plymouth Congregational Covenant.",
    href: "/beliefs",
  },
  {
    title: "Give & Stewardship",
    category: "Give",
    description:
      "Give in person on Sunday or by mail to PO Box 516, Toulon, IL 61483 to support local ministry and 22 Mission Board projects.",
    href: "/give",
  },
  {
    title: "Confidential Prayer Request & Pastoral Care",
    category: "Care",
    description:
      "Share a private prayer request with Pastor Warton and our Board of Deacons or contact the church office at (309) 286-4901.",
    href: "/contact#prayer",
  },
];

const QUICK_TOPICS = [
  "Plan a visit",
  "Pastor Warton",
  "Y&Y",
  "Men of Fire",
  "Choir",
  "VBS",
  "Missions",
  "Beliefs",
  "Lenten",
  "Give",
];

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const index = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = [...STATIC_PAGES];
    MINISTRIES.forEach((m) =>
      items.push({
        title: m.title,
        category: "Ministry",
        description: `${m.schedule} — ${m.summary}`,
        href: `/ministries#${m.id}`,
      })
    );
    RECENT_MESSAGES.forEach((msg) =>
      items.push({
        title: msg.title,
        category: `Message · ${msg.series}`,
        description: `${msg.date} · ${msg.scripture} — ${msg.summary}`,
        href: "/messages",
      })
    );
    [...REGULAR_GATHERINGS, ...SEASONAL_HIGHLIGHTS].forEach((ev) =>
      items.push({
        title: ev.title,
        category: `Event · ${ev.badge}`,
        description: `${ev.when} · ${ev.where} — ${ev.description}`,
        href: "/events",
      })
    );
    VISIT_FAQS.forEach((faq) =>
      items.push({
        title: faq.question,
        category: "FAQ",
        description: faq.answer,
        href: "/visit#faq",
      })
    );
    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 10);
    return index.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [index, query]);

  return (
    <section className="bg-paper py-14 sm:py-20 min-h-[70vh]">
      <div className="max-w-4xl mx-auto px-5 space-y-8">
        <div className="space-y-3">
          <p className="eyebrow eyebrow-crimson">Search</p>
          <h1 className="font-display text-4xl sm:text-6xl text-ink leading-[1.05]">
            Find anything on our site.
          </h1>
          <p className="text-soft text-lg">
            Search ministries, Sunday worship details, sermons, events, beliefs,
            or FAQs.
          </p>
        </div>

        <div className="relative">
          <SearchIcon className="w-5 h-5 text-soft absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “Y&Y”, “Choir”, “VBS”, “Pastor Warton”, “10:30”..."
            aria-label="Search site"
            className="w-full rounded-full border border-line bg-cream pl-12 pr-5 py-3.5 text-base sm:text-lg text-ink shadow-xs"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {QUICK_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setQuery(topic)}
              className="rounded-full border border-line bg-cream px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-crimson hover:text-crimson transition-colors cursor-pointer"
            >
              {topic}
            </button>
          ))}
        </div>

        <div className="divide-y divide-line border-y border-line">
          {results.length === 0 ? (
            <div className="py-12 text-center text-soft">
              No results found for “{query}”. Try another keyword or{" "}
              <Link href="/contact" className="underline text-crimson font-semibold">
                contact our church office
              </Link>
              .
            </div>
          ) : (
            results.map((item) => (
              <Link
                key={`${item.category}-${item.title}`}
                href={item.href}
                className="py-5 flex items-start justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-crimson">
                    {item.category}
                  </span>
                  <h2 className="font-display text-2xl text-ink group-hover:text-crimson transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-sm sm:text-base text-soft leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-soft group-hover:text-crimson group-hover:translate-x-1 transition-all shrink-0 mt-2" />
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
