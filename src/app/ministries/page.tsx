import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Calendar, HeartHandshake } from "lucide-react";
import { MINISTRIES, CURRENT_MISSION_FOCUS } from "@/data/ministries";

export const metadata: Metadata = {
  title: "Ministries & Groups",
  description:
    "Explore Children's Ministries & VBS, Y&Y Bible Study for Youth & Young Adults, Men of Fire, Adult Choir & Special Music, and our Mission Board serving 22 projects.",
};

export default function MinistriesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-paper pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-line/70">
        <div className="max-w-[1240px] mx-auto px-5 space-y-6">
          <div className="max-w-3xl space-y-4">
            <p className="eyebrow eyebrow-crimson">Ministries &amp; Groups</p>
            <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] text-ink">
              Faith doesn’t end on <em className="italic text-crimson">Sunday.</em>
            </h1>
            <p className="text-lg sm:text-xl text-soft leading-relaxed">
              We grow best when we open Scripture together, welcome every
              generation, sing with joy, and serve our Stark County neighbors
              and missions around the world.
            </p>
          </div>

          {/* Quick Jump Pills */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            {MINISTRIES.map((m) => (
              <a
                key={m.id}
                href={`#${m.id}`}
                className="rounded-full border border-line bg-cream px-4 py-2 text-sm font-semibold text-ink hover:border-crimson hover:text-crimson transition-colors"
              >
                {m.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Editorial Ministry Sections */}
      {MINISTRIES.map((ministry, idx) => {
        const isStone = idx % 2 === 1;
        const imageFirst = idx % 2 === 0;
        return (
          <section
            key={ministry.id}
            id={ministry.id}
            className={`${
              isStone ? "bg-stone" : "bg-paper"
            } py-16 sm:py-22 border-b border-line/70 scroll-mt-24`}
          >
            <div className="max-w-[1240px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div
                className={`lg:col-span-5 ${
                  imageFirst ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-line bg-cream">
                  <img
                    src={ministry.photo}
                    alt={ministry.photoAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-7 space-y-4 ${
                  imageFirst ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <p className="eyebrow eyebrow-crimson">{ministry.eyebrow}</p>
                <h2 className="font-display text-3xl sm:text-5xl text-ink leading-[1.06]">
                  {ministry.title}
                </h2>
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-crimson bg-crimson-tint px-3.5 py-1.5 rounded-full">
                  <Calendar className="w-4 h-4" />
                  {ministry.schedule}
                </p>
                <p className="text-lg text-soft leading-relaxed">
                  {ministry.summary}
                </p>
                <ul className="space-y-2.5 pt-2">
                  {ministry.details.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-base text-ink/90"
                    >
                      <CheckCircle2 className="w-5 h-5 text-crimson shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3">
                  <Link
                    href="/contact"
                    className="editorial-link text-crimson text-base"
                  >
                    Interested in joining or learning more? Contact us
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Monthly Mission Focus Callout */}
      <section className="bg-[#9c0730] text-white py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="eyebrow eyebrow-light">
              <HeartHandshake className="w-4 h-4 inline mr-1" />
              {CURRENT_MISSION_FOCUS.monthLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl leading-[1.06]">
              Supporting {CURRENT_MISSION_FOCUS.totalProjects} missions locally
              &amp; globally.
            </h2>
            <p className="text-lg text-[#f7dde4] leading-relaxed">
              Every month our Mission Board highlights a targeted collection for
              the local Food Pantry (currently:{" "}
              <strong className="text-white">
                {CURRENT_MISSION_FOCUS.foodPantryItem}
              </strong>
              ) alongside featured partners such as{" "}
              <strong className="text-white">
                {CURRENT_MISSION_FOCUS.featuredPartners.join(" and ")}
              </strong>
              .
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <Link
              href="/give"
              className="btn-pill btn-cream text-base px-6 py-3"
            >
              Support Missions
            </Link>
            <Link
              href="/events"
              className="btn-pill btn-outline-light text-base px-6 py-3"
            >
              Fellowship Meals &amp; Events
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
