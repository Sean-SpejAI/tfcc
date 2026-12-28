import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CONFESSION_OF_FAITH } from "@/data/site";

export const metadata: Metadata = {
  title: "What We Believe",
  description:
    "Our Confession of Faith, Six Core Purposes, and historic Plymouth Covenant at First Congregational Church of Toulon.",
};

export default function BeliefsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-paper pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-line/70">
        <div className="max-w-4xl mx-auto px-5 space-y-5">
          <p className="eyebrow eyebrow-crimson">What We Believe</p>
          <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] text-ink">
            Our Confession of <em className="italic text-crimson">Faith.</em>
          </h1>
          <p className="text-xl sm:text-2xl font-display text-ink/90 leading-snug pt-2 border-l-4 border-crimson pl-5">
            {CONFESSION_OF_FAITH.statement}
          </p>
        </div>
      </section>

      {/* Numbered 6 Core Purposes (Capitol City Statements layout) */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="max-w-[1240px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="eyebrow eyebrow-crimson">Our Calling</p>
            <h2 className="font-display text-3xl sm:text-5xl text-ink leading-[1.06]">
              As an expression of our faith, our purpose shall be to:
            </h2>
            <p className="text-soft text-base leading-relaxed">
              These six commitments shape our Sunday worship, our Bible studies,
              our hospitality, and our service across Stark County and beyond.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-line border-y border-line">
            {CONFESSION_OF_FAITH.purposes.map((item) => (
              <div
                key={item.num}
                className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 font-display text-3xl text-crimson">
                  {item.num}
                </span>
                <div className="sm:col-span-10 space-y-1.5">
                  <h3 className="font-display text-2xl sm:text-3xl text-ink">
                    {item.title}
                  </h3>
                  <p className="text-soft text-base sm:text-[17px] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Historic Plymouth Covenant Band */}
      <section className="bg-[#9c0730] text-white py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-5 space-y-6">
          <p className="eyebrow eyebrow-light">Our Covenant</p>
          <h2 className="font-display text-3xl sm:text-5xl leading-[1.08]">
            Walking together in God’s word of truth.
          </h2>
          <p className="text-lg text-[#f7dde4] leading-relaxed">
            {CONFESSION_OF_FAITH.covenantIntro}
          </p>
          <blockquote className="font-display italic text-2xl sm:text-4xl leading-snug text-white border-l-4 border-gold pl-6 py-2">
            {CONFESSION_OF_FAITH.covenantQuote}
          </blockquote>
        </div>
      </section>

      {/* Next Step CTA */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-5 text-center space-y-5">
          <h2 className="font-display text-3xl sm:text-5xl text-ink">
            Have questions about faith or our church?
          </h2>
          <p className="text-soft text-lg">
            We’re always happy to talk—whether over coffee after Sunday worship,
            by phone, or by message.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/visit"
              className="btn-pill btn-primary text-base px-7 py-3"
            >
              Plan Your Visit
            </Link>
            <Link
              href="/contact"
              className="btn-pill btn-outline-ink text-base px-7 py-3"
            >
              Ask a Question
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
