import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Building2, HeartHandshake, ArrowRight } from "lucide-react";
import { SITE } from "@/data/site";
import { CURRENT_MISSION_FOCUS } from "@/data/ministries";

export const metadata: Metadata = {
  title: "Give & Stewardship",
  description:
    "Support the ministry, historic sanctuary stewardship, and 22 mission projects of First Congregational Church of Toulon.",
};

export default function GivePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-paper pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-line/70">
        <div className="max-w-4xl mx-auto px-5 space-y-5">
          <p className="eyebrow eyebrow-crimson">Generosity &amp; Stewardship</p>
          <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] text-ink">
            Give cheerfully. <em className="italic text-crimson">Serve</em>{" "}
            together.
          </h1>
          <p className="text-lg sm:text-xl text-soft leading-relaxed">
            Thank you for supporting the worship, pastoral ministry, historic
            sanctuary care, and 22 local and global mission projects of First
            Congregational Church of Toulon.
          </p>
          <blockquote className="font-display italic text-xl sm:text-2xl text-ink border-l-4 border-crimson pl-5 pt-1">
            {CURRENT_MISSION_FOCUS.scriptureQuote}
            <footer className="not-italic font-sans text-sm font-semibold text-soft mt-1.5">
              — {CURRENT_MISSION_FOCUS.scriptureRef}
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Ways to Give */}
      <section className="bg-cream py-16 sm:py-22 border-b border-line/70">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="space-y-2 mb-10">
            <p className="eyebrow eyebrow-crimson">Ways to Give</p>
            <h2 className="font-display text-3xl sm:text-5xl text-ink">
              Simple, faithful stewardship.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-paper border border-line p-7 space-y-3">
              <div className="w-11 h-11 rounded-full bg-crimson-tint text-crimson flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="font-display text-2xl text-ink">
                In Person on Sunday
              </h3>
              <p className="text-soft text-base leading-relaxed">
                Offerings are received during our Sunday morning worship service
                at 10:30 AM. If you are visiting as our guest, please feel zero
                obligation to give—we’re simply glad you’re here!
              </p>
            </div>

            <div className="rounded-2xl bg-paper border border-line p-7 space-y-3">
              <div className="w-11 h-11 rounded-full bg-crimson-tint text-crimson flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="font-display text-2xl text-ink">By Mail</h3>
              <p className="text-soft text-base leading-relaxed">
                Checks payable to{" "}
                <strong className="text-ink">
                  First Congregational Church of Toulon
                </strong>{" "}
                may be mailed anytime to:
              </p>
              <p className="text-sm font-semibold text-ink bg-cream border border-line rounded-xl px-4 py-3">
                First Congregational Church of Toulon
                <br />
                {SITE.mailingAddress}
              </p>
              <p className="text-xs text-soft">
                Include “Mission Board” or “Food Pantry” in the memo line to
                designate a mission gift.
              </p>
            </div>

            <div className="rounded-2xl bg-[#2b302c] text-white p-7 space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-full bg-white/12 text-gold flex items-center justify-center">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h3 className="font-display text-2xl text-white">
                  Missions &amp; Special Gifts
                </h3>
                <p className="text-[#d8d6cf] text-base leading-relaxed">
                  Want to give toward our 22 Mission Board partners, the monthly
                  Food Pantry focus, or memorial/legacy giving? Our church
                  office is happy to help.
                </p>
              </div>
              <div className="pt-3">
                <Link
                  href="/contact"
                  className="btn-pill btn-cream text-sm px-5 py-2.5"
                >
                  Contact the Church Office
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where Your Generosity Goes */}
      <section className="bg-stone py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-5 space-y-6">
          <p className="eyebrow eyebrow-crimson">Impact</p>
          <h2 className="font-display text-3xl sm:text-5xl text-ink">
            Where your gifts make a difference.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="rounded-2xl bg-cream border border-line p-6 space-y-2">
              <h3 className="font-display text-2xl text-ink">
                Local Ministry &amp; Historic Sanctuary
              </h3>
              <p className="text-soft text-base leading-relaxed">
                Supports Sunday worship and livestreams, pastoral ministry,
                Vacation Bible School, Y&amp;Y Bible Study, Men of Fire, music
                ministry, and faithful stewardship of our 1914 brick sanctuary.
              </p>
            </div>
            <div className="rounded-2xl bg-cream border border-line p-6 space-y-2">
              <h3 className="font-display text-2xl text-ink">
                22 Mission Board Projects
              </h3>
              <p className="text-soft text-base leading-relaxed">
                Extends practical compassion to Stark County neighbors (Food
                Pantry, Freedom House, emergency local care) as well as national
                and international Christian ministries (such as Menno Haven and
                global missions).
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
