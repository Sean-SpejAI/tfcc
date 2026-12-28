import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { SITE } from "@/data/site";
import { ChurchForm } from "@/components/InteractiveForms";

export const metadata: Metadata = {
  title: "Care, Prayer & Contact",
  description:
    "Contact First Congregational Church of Toulon at (309) 286-4901 or fcctoulon@gmail.com, or share a confidential prayer request with Pastor Warton and our Deacons.",
};

export default function ContactPage() {
  return (
    <div>
      {/* Hero & Direct Info Strip */}
      <section className="bg-paper pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-line/70">
        <div className="max-w-[1240px] mx-auto px-5 space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="eyebrow eyebrow-crimson">Care &amp; Contact</p>
            <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] text-ink">
              Let’s <em className="italic text-crimson">connect.</em>
            </h1>
            <p className="text-lg sm:text-xl text-soft leading-relaxed">
              Have a question about Sunday worship, want to join a group, or
              need prayer or pastoral care during a difficult season? We’d love
              to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl bg-cream border border-line p-6 space-y-2">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-crimson flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                Call
              </p>
              <a
                href={SITE.phoneHref}
                className="font-display text-2xl text-ink hover:text-crimson transition-colors block"
              >
                {SITE.phone}
              </a>
              <p className="text-xs text-soft">Church office telephone</p>
            </div>

            <div className="rounded-2xl bg-cream border border-line p-6 space-y-2">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-crimson flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                Email
              </p>
              <a
                href={SITE.emailHref}
                className="font-display text-xl sm:text-2xl text-ink hover:text-crimson transition-colors block break-all"
              >
                {SITE.email}
              </a>
              <p className="text-xs text-soft">General &amp; pastoral inquiries</p>
            </div>

            <div className="rounded-2xl bg-cream border border-line p-6 space-y-2">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-crimson flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                Visit
              </p>
              <p className="text-base font-semibold text-ink">
                {SITE.streetAddress}
                <br />
                {SITE.cityStateZip}
              </p>
              <a
                href={SITE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-crimson underline underline-offset-4"
              >
                Get directions
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="rounded-2xl bg-cream border border-line p-6 space-y-2">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-crimson flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                Worship &amp; Mail
              </p>
              <p className="text-base font-semibold text-ink">
                {SITE.serviceTime}
              </p>
              <p className="text-xs text-soft">
                Mailing: {SITE.mailingAddress}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Forms: Confidential Prayer & General Contact */}
      <section className="bg-stone py-16 sm:py-24">
        <div className="max-w-[1240px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Confidential Prayer Request */}
          <div id="prayer" className="space-y-5 scroll-mt-24">
            <p className="eyebrow eyebrow-crimson">Care &amp; Support</p>
            <h2 className="font-display text-3xl sm:text-5xl text-ink leading-[1.06]">
              Share a confidential prayer request.
            </h2>
            <p className="text-soft text-base leading-relaxed">
              For pastoral care, hospital visits, or prayer during a difficult
              time, send a private note below or contact Pastor Warton and our
              Board of Deacons directly at{" "}
              <a href={SITE.phoneHref} className="underline text-ink font-semibold">
                {SITE.phone}
              </a>
              .
            </p>
            <ChurchForm mode="prayer" />
          </div>

          {/* General Inquiry */}
          <div className="space-y-5">
            <p className="eyebrow eyebrow-crimson">General Inquiry</p>
            <h2 className="font-display text-3xl sm:text-5xl text-ink leading-[1.06]">
              Send us a message.
            </h2>
            <p className="text-soft text-base leading-relaxed">
              Curious about Y&amp;Y Bible Study, Men of Fire, Adult Choir,
              Vacation Bible School, or our Mission Board? Write to us anytime
              and someone from our church will follow up.
            </p>
            <ChurchForm mode="contact" />
          </div>
        </div>
      </section>
    </div>
  );
}
