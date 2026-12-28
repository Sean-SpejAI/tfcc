import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import {
  SITE,
  PASTOR,
  LEADERSHIP,
  HISTORY_TIMELINE,
} from "@/data/site";

export const metadata: Metadata = {
  title: "About & 180-Year Heritage",
  description:
    "Meet Pastor Warton Hertz de Oliveira, our leadership team, and explore 180 years of First Congregational Church of Toulon (1846–2026) in Stark County, Illinois.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-paper pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-line/70">
        <div className="max-w-[1240px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="eyebrow eyebrow-crimson">About Us</p>
            <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] text-ink">
              Get to know <em className="italic text-crimson">Toulon FCC.</em>
            </h1>
            <p className="text-lg sm:text-xl text-soft leading-relaxed">
              A church that loves Jesus, takes His Word seriously, honors 180
              years of courageous faith, and cares deeply for the people of
              Toulon and Stark County.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/beliefs"
                className="btn-pill btn-primary text-sm sm:text-base px-6 py-3"
              >
                What We Believe
              </Link>
              <a
                href="#heritage"
                className="btn-pill btn-outline-ink text-sm sm:text-base px-6 py-3"
              >
                180-Year Timeline
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-line">
              <img
                src="/images/exterior.jpg"
                alt="Carved stone Congregational Church inscription and stained glass window"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are + Affiliations */}
      <section className="bg-cream py-16 sm:py-20 border-b border-line/70">
        <div className="max-w-[1240px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="eyebrow eyebrow-crimson">Our Identity</p>
            <h2 className="font-display text-3xl sm:text-4xl text-ink leading-[1.1]">
              Rooted in Congregational fellowship.
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-soft text-lg leading-relaxed">
            <p>
              First Congregational Church of Toulon is a self-governing local
              church affiliated with the{" "}
              <strong className="text-ink">{SITE.affiliations[0]}</strong> and
              the <strong className="text-ink">{SITE.affiliations[1]}</strong>.
            </p>
            <p>
              In the Congregational way, Jesus Christ is the sole head of the
              Church, Scripture is our trusted guide, and every member has a
              voice and calling in the life of the congregation—a tradition we
              have practiced right here in Stark County since November 29, 1846.
            </p>
            <div className="pt-2">
              <Link
                href="/beliefs"
                className="editorial-link text-crimson text-base"
              >
                Read our Confession of Faith &amp; Covenant
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Pastor Warton */}
      <section id="pastor" className="bg-paper py-16 sm:py-24 scroll-mt-24">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="aspect-[4/4.6] max-w-md rounded-2xl overflow-hidden shadow-md border border-line bg-stone">
                <img
                  src={PASTOR.photo}
                  alt={PASTOR.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="eyebrow eyebrow-crimson">Our Pastor</p>
              <h2 className="font-display text-4xl sm:text-5xl text-ink leading-[1.06]">
                {PASTOR.name}
              </h2>
              <div className="space-y-4 text-soft text-[17px] leading-relaxed">
                {PASTOR.fullBio.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  href="/messages"
                  className="btn-pill btn-primary text-sm px-5 py-2.5"
                >
                  Watch Pastor Warton’s Messages
                </Link>
                <Link
                  href="/contact"
                  className="btn-pill btn-outline-ink text-sm px-5 py-2.5"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Ministry Teams */}
      <section className="bg-stone py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="eyebrow eyebrow-crimson">Leadership &amp; Ministry</p>
            <h2 className="font-display text-3xl sm:text-5xl text-ink">
              People serving our church family.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LEADERSHIP.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl bg-cream border border-line/80 p-6 sm:p-7 space-y-2"
              >
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-crimson">
                  {item.role}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-ink">
                  {item.name}
                </h3>
                <p className="text-soft text-base leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 180-Year Heritage Timeline */}
      <section id="heritage" className="bg-[#2b302c] text-[#ecebe6] py-20 sm:py-24 scroll-mt-24">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7 space-y-4">
              <p className="eyebrow eyebrow-gold">Our Heritage · 1846–2026</p>
              <h2 className="font-display text-white text-4xl sm:text-6xl leading-[1.05]">
                180 years of faithful witness in Illinois.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#323a34] border border-white/12 p-5 flex items-start gap-3.5">
                <Award className="w-6 h-6 text-gold shrink-0 mt-0.5" />
                <p className="text-sm text-[#d8d6cf] leading-relaxed">
                  Honored in 2010 by the{" "}
                  <strong className="text-white">
                    Illinois State Historical Society
                  </strong>{" "}
                  as a “Historic Church” for our founders’ courageous
                  abolitionist and Underground Railroad witness.
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-white/12 border-y border-white/12">
            {HISTORY_TIMELINE.map((milestone) => (
              <div
                key={milestone.year}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <span className="md:col-span-3 font-display text-2xl sm:text-3xl text-gold">
                  {milestone.year}
                </span>
                <div className="md:col-span-9 space-y-2">
                  <h3 className="font-display text-2xl sm:text-3xl text-white">
                    {milestone.title}
                  </h3>
                  <p className="text-[#d4d6d1] text-base sm:text-lg leading-relaxed">
                    {milestone.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#a7ada8] mt-8">
            Historical research drawn from church records dating back to 1846
            (over 1,700 members, 800 baptisms, and continuous meeting minutes)
            and Floyd E. Ham’s historical summary,{" "}
            <em>First Congregational Church, Toulon, Illinois, 1846–2014</em>.
          </p>
        </div>
      </section>
    </div>
  );
}
