import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import { SITE, VISIT_FAQS } from "@/data/site";
import { Accordion } from "@/components/Accordion";
import { ChurchForm } from "@/components/InteractiveForms";

export const metadata: Metadata = {
  title: "Plan Your Visit",
  description:
    "Visiting First Congregational Church of Toulon for the first time? Service times, directions, parking, kids info, and what to expect on Sunday at 10:30 AM.",
};

export default function VisitPage() {
  return (
    <div>
      {/* Editorial Hero */}
      <section className="bg-paper pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-line/70">
        <div className="max-w-[1240px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="eyebrow eyebrow-crimson">Plan Your Visit</p>
            <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] text-ink">
              Your first <em className="italic text-crimson">Sunday.</em>
            </h1>
            <p className="text-lg sm:text-xl text-soft leading-relaxed max-w-2xl">
              Visiting a new church can feel unfamiliar. We want you to feel at
              home from the moment you step through the doors on Henderson
              Street. Here’s everything you can expect.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#let-us-know"
                className="btn-pill btn-primary text-base px-6 py-3"
              >
                Let Us Know You’re Coming
              </a>
              <Link
                href="/messages"
                className="btn-pill btn-outline-ink text-base px-6 py-3"
              >
                Watch a Service First
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-line">
              <img
                src="/images/church-wide.jpg"
                alt="Front entrance of First Congregational Church of Toulon"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* At a Glance Table */}
      <section className="bg-cream py-16 sm:py-20 border-b border-line/70">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-2">
              <p className="eyebrow eyebrow-crimson">At a Glance</p>
              <h2 className="font-display text-3xl sm:text-4xl text-ink">
                Sunday morning.
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-line border-y border-line">
              {[
                {
                  label: "SUNDAY WORSHIP",
                  text: "Every Sunday at 10:30 AM · lasts about an hour",
                },
                {
                  label: "ADDRESS",
                  text: SITE.fullAddress,
                  action: {
                    label: "Get Directions",
                    href: SITE.googleMapsUrl,
                    external: true,
                  },
                },
                {
                  label: "PARKING & DOORS",
                  text: "Convenient street parking right along N. Henderson Street. Enter through the front double doors beneath the white cross, where greeters will welcome you.",
                },
                {
                  label: "WHAT TO WEAR",
                  text: "Come as you are—jeans, sweaters, business casual, or Sunday best. There is no dress code.",
                },
                {
                  label: "KIDS",
                  text: "Kids are warmly welcomed in worship, with a dedicated Children’s Sermon every Sunday morning.",
                },
                {
                  label: "ONLINE",
                  text: "Can’t make it in person? Watch our livestream every Sunday starting at 10:25 AM on Facebook.",
                  action: {
                    label: "Watch on Facebook",
                    href: SITE.facebookUrl,
                    external: true,
                  },
                },
                {
                  label: "QUESTIONS",
                  text: `${SITE.phone} · ${SITE.email}`,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <span className="sm:col-span-4 text-xs font-bold tracking-[0.14em] uppercase text-soft pt-1">
                    {item.label}
                  </span>
                  <div className="sm:col-span-8 text-base text-ink space-y-1.5">
                    <p>{item.text}</p>
                    {item.action && (
                      <a
                        href={item.action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-crimson underline underline-offset-4"
                      >
                        {item.action.label}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What Worship Feels Like */}
      <section className="bg-stone py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
              <img
                src="/images/sanctuary.jpg"
                alt="Sanctuary interior during Children's Sermon"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-4">
            <p className="eyebrow eyebrow-crimson">Inside the Sanctuary</p>
            <h2 className="font-display text-3xl sm:text-5xl text-ink leading-[1.08]">
              Historic beauty. Friendly faces.
            </h2>
            <p className="text-soft text-lg leading-relaxed">
              Our 1914 “Akron Plan” brick sanctuary is filled with natural light
              from three grand stained-glass windows—and even more importantly,
              with warm neighbors who are genuinely glad you came.
            </p>
            <p className="text-soft text-lg leading-relaxed">
              We sing beloved hymns accompanied by organ and piano, enjoy Adult
              Choir anthems and special music, lift up joys and concerns in
              prayer, gather kids up front for a Children’s Sermon, and open the
              Bible together with Pastor Warton.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/messages#order-of-worship"
                className="editorial-link text-ink hover:text-crimson"
              >
                See a typical Order of Worship
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={SITE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-ink hover:text-crimson"
              >
                <MapPin className="w-4 h-4" />
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="bg-paper py-16 sm:py-24 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-5">
          <div className="space-y-3 mb-10">
            <p className="eyebrow eyebrow-crimson">Questions People Ask</p>
            <h2 className="font-display text-4xl sm:text-5xl text-ink">
              Good questions. Straight answers.
            </h2>
          </div>
          <Accordion items={VISIT_FAQS} />
        </div>
      </section>

      {/* Let Us Know You're Coming Form */}
      <section
        id="let-us-know"
        className="bg-stone py-16 sm:py-24 scroll-mt-24"
      >
        <div className="max-w-3xl mx-auto px-5">
          <div className="space-y-3 mb-8">
            <p className="eyebrow eyebrow-crimson">Optional Head-Start</p>
            <h2 className="font-display text-4xl sm:text-5xl text-ink">
              Let us know you’re coming.
            </h2>
            <p className="text-soft text-lg">
              Planning a visit isn’t required, of course—you can always just
              show up! If you’d like someone to greet you at the door or answer
              a question ahead of time, drop us a quick note below.
            </p>
          </div>
          <ChurchForm mode="visit" />
        </div>
      </section>
    </div>
  );
}
