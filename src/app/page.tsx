import Link from "next/link";
import { ArrowRight, ExternalLink, Play, ShieldCheck } from "lucide-react";
import { SITE, PASTOR } from "@/data/site";
import { CURRENT_SERIES } from "@/data/messages";
import { CURRENT_MISSION_FOCUS } from "@/data/ministries";

export default function HomePage() {
  return (
    <div>
      {/* BAND 1: Full-Bleed Architectural Hero */}
      <section className="relative overflow-hidden bg-[#2b302c]">
        <div className="relative min-h-[470px] sm:min-h-[540px] lg:min-h-[600px] flex items-end">
          <img
            src="/images/church-wide.jpg"
            alt="Historic brick sanctuary of First Congregational Church of Toulon, Illinois"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1d211e]/88 via-[#1d211e]/35 to-[#1d211e]/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1d211e]/20 via-transparent to-[#1d211e]/55" />

          <div className="relative z-10 max-w-[1240px] w-full mx-auto px-5 py-12 sm:py-16 lg:py-20">
            <div className="max-w-3xl lg:ml-auto lg:text-left">
              <p className="eyebrow eyebrow-gold mb-3">
                Toulon, Illinois · Since 1846
              </p>
              <h1 className="font-display text-white text-[40px] sm:text-[60px] lg:text-[78px] leading-[1.03] drop-shadow-sm">
                Discover Jesus.
                <br />
                Walk together in <em className="italic">faith.</em>
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: Dark Charcoal Hero Info Strip */}
      <section className="bg-[#2b302c] text-white">
        <div className="max-w-[1240px] mx-auto px-5 py-10 sm:py-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/15">
            <p className="text-lg sm:text-xl text-[#ecebe6] max-w-xl leading-relaxed">
              A welcoming, Bible-centered church in the heart of Stark County
              where every generation can worship God, understand Scripture, and
              love our neighbors.
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/visit"
                className="btn-pill btn-primary text-base px-6 py-3.5"
              >
                Plan Your Visit
              </Link>
              <Link
                href="/messages"
                className="btn-pill btn-outline-light text-base px-6 py-3.5"
              >
                Watch a Service
              </Link>
            </div>
          </div>

          <div className="pt-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#a7ada8] mb-1">
                Sundays
              </p>
              <p className="text-lg font-semibold text-white">
                10:30 AM Worship
              </p>
            </div>
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#a7ada8] mb-1">
                Where
              </p>
              <a
                href={SITE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-white underline underline-offset-4 decoration-white/50 hover:decoration-gold transition-colors"
              >
                218 N. Henderson St, Toulon
              </a>
            </div>
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#a7ada8] mb-1">
                Watch Online
              </p>
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-white underline underline-offset-4 decoration-white/50 hover:decoration-gold transition-colors inline-flex items-center gap-1.5"
              >
                Facebook Live at 10:30 AM
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-[#d4d6d1]">
            <span>
              New to Toulon FCC?{" "}
              <Link
                href="/visit#faq"
                className="text-white font-semibold underline underline-offset-4 hover:text-gold"
              >
                Read our FAQ →
              </Link>
            </span>
            <span>
              Looking for a Bible study?{" "}
              <Link
                href="/ministries#youth-young-adults"
                className="text-white font-semibold underline underline-offset-4 hover:text-gold"
              >
                Y&amp;Y &amp; Men of Fire →
              </Link>
            </span>
          </div>
        </div>
      </section>

      {/* Signature 3-color thin accent rule */}
      <div className="h-1.5 w-full flex">
        <div className="flex-1 bg-crimson" />
        <div className="flex-1 bg-gold" />
        <div className="flex-1 bg-[#2b302c]" />
      </div>

      {/* BAND 3: 3-Photo Community Strip */}
      <section className="bg-paper py-12 sm:py-16">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                src: "/images/choir.jpg",
                alt: "Adult Choir leading worship in the sanctuary",
                label: "Worship & choir",
              },
              {
                src: "/images/vbs-1.jpg",
                alt: "Kids learning and making crafts during Vacation Bible School",
                label: "Kids & VBS",
              },
              {
                src: "/images/sanctuary.jpg",
                alt: "Children's Sermon inside our historic stained-glass sanctuary",
                label: "Every generation together",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm group"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <span className="absolute bottom-3.5 left-3.5 rounded-full bg-cream/95 text-ink text-xs font-semibold px-3.5 py-1.5 shadow-sm">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 4: Welcome + Overlapping Pastor Warton Card */}
      <section className="bg-paper pt-4 pb-20 sm:pb-24">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            {/* Left Editorial Welcome */}
            <div className="lg:col-span-6 space-y-6">
              <p className="eyebrow eyebrow-crimson">Welcome</p>
              <h2 className="font-display text-4xl sm:text-[54px] leading-[1.06] text-ink">
                Wherever you are in your spiritual journey, you’re{" "}
                <em className="italic text-crimson">welcome</em> here.
              </h2>
              <p className="text-soft text-lg leading-relaxed">
                Some people here are discovering Jesus for the first time. Some
                are returning to church after years away. Others have worshiped
                in these pews for generations and want to keep growing.
              </p>
              <p className="text-soft text-lg leading-relaxed">
                You don’t need a church background, the right clothes, or all
                the answers. Come as you are, step inside our historic sanctuary,
                and feel right at home.
              </p>

              <div className="pt-4 space-y-4">
                {[
                  {
                    prompt: "Visiting for the first time?",
                    label: "Plan your Sunday visit",
                    href: "/visit",
                  },
                  {
                    prompt: "Curious what we teach?",
                    label: "Read our Confession of Faith & Covenant",
                    href: "/beliefs",
                  },
                  {
                    prompt: "Looking to grow in Scripture?",
                    label: "Explore Y&Y Bible Study & Men of Fire",
                    href: "/ministries",
                  },
                  {
                    prompt: "Going through something difficult?",
                    label: "Share a confidential prayer request",
                    href: "/contact#prayer",
                  },
                  {
                    prompt: "Want to know our story?",
                    label: "180 years of faith in Toulon (1846–2026)",
                    href: "/about",
                  },
                ].map((item) => (
                  <div key={item.label} className="text-base">
                    <span className="text-soft">{item.prompt} </span>
                    <Link
                      href={item.href}
                      className="editorial-link text-ink hover:text-crimson"
                    >
                      {item.label}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Portrait + Overlapping Bio Card */}
            <div className="lg:col-span-6 lg:pl-6">
              <div className="relative max-w-md mx-auto lg:ml-auto">
                <div className="aspect-[4/4.6] rounded-2xl overflow-hidden shadow-md bg-stone">
                  <img
                    src={PASTOR.photo}
                    alt={PASTOR.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="relative sm:ml-8 -mt-14 sm:-mt-20 bg-cream rounded-2xl p-6 sm:p-7 shadow-lg border border-line/80">
                  <h3 className="font-display text-2xl sm:text-3xl text-ink mb-2.5">
                    Meet {PASTOR.shortName}.
                  </h3>
                  <p className="text-sm sm:text-[15px] text-soft leading-relaxed mb-3">
                    {PASTOR.shortBio[0]}
                  </p>
                  <p className="text-sm sm:text-[15px] text-soft leading-relaxed mb-4">
                    {PASTOR.shortBio[1]}
                  </p>
                  <Link
                    href="/about#pastor"
                    className="editorial-link text-sm text-crimson"
                  >
                    About {PASTOR.shortName}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 5: Dark Teaching & Watch Spotlight (with signature V-notch) */}
      <section className="section-notch-top bg-[#2b302c] text-[#ecebe6] py-20 sm:py-24">
        <div className="max-w-[1240px] mx-auto px-5">
          <p className="eyebrow eyebrow-gold mb-4">How We Worship &amp; Teach</p>
          <h2 className="font-display text-white text-4xl sm:text-6xl lg:text-[76px] leading-[1.02] max-w-3xl mb-12">
            God’s Word.
            <br />
            <span className="text-gold">Every Sunday.</span>
            <br />
            In person &amp; online.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-lg text-[#d8d6cf] leading-relaxed">
                Every Sunday at 10:30 AM, we gather around Scripture in our
                historic sanctuary—and broadcast live on Facebook so homebound
                members, travelers, and curious neighbors can worship right
                alongside us.
              </p>

              <div className="divide-y divide-white/12 border-y border-white/12">
                {[
                  {
                    label: "SUNDAYS",
                    desc: "Expository preaching series, classic hymns, choir anthems, and weekly Facebook Live streams.",
                    href: "/messages",
                  },
                  {
                    label: "Y&Y STUDY",
                    desc: "Youth & Young Adults gathering Sunday evenings at 5:00 PM at the parsonage.",
                    href: "/ministries#youth-young-adults",
                  },
                  {
                    label: "MEN OF FIRE",
                    desc: "Men’s Bible study digging into Scripture and brotherhood on weeknights.",
                    href: "/ministries#men-of-fire",
                  },
                ].map((row) => (
                  <Link
                    key={row.label}
                    href={row.href}
                    className="py-4 flex items-center justify-between gap-4 group"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 flex-1">
                      <span className="sm:col-span-4 text-xs font-bold tracking-[0.14em] uppercase text-gold pt-1">
                        {row.label}
                      </span>
                      <span className="sm:col-span-8 text-sm sm:text-base text-[#d8d6cf] group-hover:text-white transition-colors">
                        {row.desc}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gold shrink-0 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/messages"
                  className="btn-pill btn-cream text-sm sm:text-base px-6 py-3"
                >
                  Watch Recent Messages
                </Link>
                <a
                  href={SITE.facebookVideosUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill btn-outline-light text-sm sm:text-base px-6 py-3"
                >
                  Facebook Videos
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Current Series Showcase Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#323a34] border border-white/10 p-6 sm:p-8 space-y-5 shadow-xl">
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-black/40">
                  <img
                    src="/images/stained-glass.jpg"
                    alt="Stained glass window of the cross and Bible at First Congregational Church of Toulon"
                    className="w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex flex-col justify-end p-5">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-gold mb-1">
                      {CURRENT_SERIES.season}
                    </span>
                    <h3 className="font-display text-3xl text-white">
                      “{CURRENT_SERIES.title}”
                    </h3>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-[#d8d6cf] leading-relaxed">
                  {CURRENT_SERIES.description}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <a
                    href={CURRENT_SERIES.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill btn-primary text-sm px-5 py-2.5"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Watch on Facebook
                  </a>
                  <Link
                    href="/messages#order-of-worship"
                    className="text-sm font-semibold text-white underline underline-offset-4 hover:text-gold"
                  >
                    Sunday Order of Worship →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 6: Warm Stone Ministries & Next Gen Band */}
      <section className="bg-stone py-20 sm:py-24">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
            <div className="lg:col-span-6">
              <p className="eyebrow eyebrow-crimson mb-3">
                Ministries &amp; Groups
              </p>
              <h2 className="font-display text-4xl sm:text-[54px] leading-[1.06] text-ink">
                Growing faith at every age.
              </h2>
            </div>
            <p className="lg:col-span-6 text-soft text-lg leading-relaxed">
              Whether it’s a child’s first Bible craft at VBS, young adults
              opening Scripture on Sunday nights, or singing side by side in our
              sanctuary choir, we grow best together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                tag: "KIDS · SUNDAYS & JUNE VBS",
                title: "Children’s Ministries & VBS",
                desc: "Weekly Children’s Sermons during worship, Town-Wide Vacation Bible School each June, Rally Day, and Trunk-or-Treat.",
                href: "/ministries#kids",
                linkLabel: "Kids & VBS",
                photo: "/images/vbs-1.jpg",
              },
              {
                tag: "YOUTH, YOUNG ADULTS & MEN",
                title: "Y&Y Study & Men of Fire",
                desc: "Y&Y Bible Study meets Sundays at 5:00 PM at the parsonage, and Men of Fire gathers for weeknight Scripture & brotherhood.",
                href: "/ministries#youth-young-adults",
                linkLabel: "Bible Studies",
                photo: "/images/exterior.jpg",
              },
              {
                tag: "MUSIC · SEPT–MAY & SPECIAL MUSIC",
                title: "Adult Choir & Music",
                desc: "Directed by Angela Roark—rehearsing Wednesdays (every other month) and Sunday mornings at 10:10 AM, with special music every week.",
                href: "/ministries#choir-music",
                linkLabel: "Choir & Music",
                photo: "/images/choir.jpg",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl overflow-hidden bg-cream border border-line/80 shadow-xs flex flex-col"
              >
                <div className="aspect-[16/10] bg-paper overflow-hidden">
                  <img
                    src={card.photo}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-crimson mb-2">
                      {card.tag}
                    </p>
                    <h3 className="font-display text-2xl sm:text-[28px] text-ink mb-2.5">
                      {card.title}
                    </h3>
                    <p className="text-soft text-[15px] leading-relaxed mb-5">
                      {card.desc}
                    </p>
                  </div>
                  <Link
                    href={card.href}
                    className="editorial-link text-sm text-ink hover:text-crimson"
                  >
                    {card.linkLabel}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm text-soft flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-crimson shrink-0" />
            <span>
              All ages and backgrounds are welcome—no membership is required to
              visit a service, join a study, or sing in the choir.
            </span>
          </p>
        </div>
      </section>

      {/* BAND 7: Full-Bleed Sanctuary Experience Band */}
      <section className="relative bg-[#2b302c] min-h-[480px] sm:min-h-[540px] flex items-end overflow-hidden">
        <img
          src="/images/sanctuary.jpg"
          alt="Sunday worship inside First Congregational Church of Toulon"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/20" />
        <div className="relative z-10 max-w-[1240px] w-full mx-auto px-5 py-12 flex justify-end">
          <div className="bg-cream text-ink rounded-2xl p-7 sm:p-9 max-w-md shadow-2xl border border-line/70">
            <h3 className="font-display text-3xl sm:text-4xl mb-3">
              What Sunday is like.
            </h3>
            <p className="text-soft text-base leading-relaxed mb-5">
              Friendly faces, classic hymns in our 1914 stained-glass sanctuary,
              a Children’s Sermon, heartfelt prayer, and practical biblical
              teaching. Worship starts at 10:30 AM and lasts about an hour.
            </p>
            <Link
              href="/visit"
              className="editorial-link text-sm text-crimson"
            >
              See what to expect
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* BAND 8: Deep Burgundy Missions & Outreach Band */}
      <section className="bg-[#9c0730] text-white py-20 sm:py-24">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="eyebrow eyebrow-light">Missions &amp; Outreach</p>
              <h2 className="font-display text-4xl sm:text-[56px] leading-[1.05]">
                Serving Toulon and the world.
              </h2>
              <p className="text-lg text-[#f7dde4] leading-relaxed max-w-2xl">
                Since our very first mission offering in 1851, generosity has
                defined this church. Today our Mission Board supports{" "}
                <strong className="text-white">
                  {CURRENT_MISSION_FOCUS.totalProjects} local, national, and
                  international projects
                </strong>
                —plus monthly Stark County Food Pantry drives, community
                breakfasts, and joint services with neighboring Toulon churches.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/ministries#missions"
                  className="btn-pill btn-cream text-sm sm:text-base px-6 py-3"
                >
                  Explore Missions
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/give"
                  className="btn-pill btn-outline-light text-sm sm:text-base px-6 py-3"
                >
                  Give &amp; Support
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-black/20 border border-white/18 p-6 sm:p-8 space-y-4">
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-gold">
                  {CURRENT_MISSION_FOCUS.monthLabel}
                </p>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#f4c6d2] mb-1">
                    Food Pantry Focus
                  </p>
                  <p className="text-base font-medium text-white">
                    {CURRENT_MISSION_FOCUS.foodPantryItem}
                  </p>
                </div>
                <div className="pt-3 border-t border-white/15">
                  <p className="text-xs uppercase tracking-wider text-[#f4c6d2] mb-1">
                    Featured Mission Partners
                  </p>
                  <p className="text-base font-medium text-white">
                    {CURRENT_MISSION_FOCUS.featuredPartners.join(" · ")}
                  </p>
                </div>
                <p className="pt-3 border-t border-white/15 text-sm italic text-[#f7dde4]">
                  {CURRENT_MISSION_FOCUS.scriptureQuote} —{" "}
                  <span className="not-italic font-semibold text-white">
                    {CURRENT_MISSION_FOCUS.scriptureRef}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 9: Centered Invitation Band */}
      <section className="bg-cream py-20 sm:py-24 border-b border-line/70">
        <div className="max-w-2xl mx-auto px-5 text-center space-y-5">
          <p className="eyebrow eyebrow-crimson justify-center">
            Belong · Grow · Serve
          </p>
          <h2 className="font-display text-4xl sm:text-[56px] leading-[1.06] text-ink">
            There’s a place for <em className="italic text-crimson">you.</em>
          </h2>
          <p className="text-soft text-lg leading-relaxed">
            Make friends around a fellowship table, grow in Scripture, sing in
            the choir, or help serve our Stark County neighbors. Everyone has a
            part to play.
          </p>
          <div className="pt-2">
            <Link
              href="/ministries"
              className="btn-pill btn-primary text-base px-8 py-3.5"
            >
              Find Your Place
            </Link>
          </div>
        </div>
      </section>

      {/* BAND 10: "We'd love to see you." Structured Visit Table */}
      <section className="bg-paper py-20 sm:py-24">
        <div className="max-w-[1240px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="eyebrow eyebrow-crimson">Your First Sunday</p>
              <h2 className="font-display text-4xl sm:text-5xl leading-[1.06] text-ink">
                We’d love to see you.
              </h2>
              <p className="text-soft text-base pt-1">
                Join us this Sunday in Toulon—or tune in live from home.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-line border-y border-line">
              {[
                {
                  label: "WHEN",
                  value: "Sundays at 10:30 AM · about an hour",
                },
                {
                  label: "WHERE",
                  value: `${SITE.fullAddress}`,
                  link: { text: "Directions", href: SITE.googleMapsUrl, external: true },
                },
                {
                  label: "KIDS",
                  value:
                    "Children’s Sermon during Sunday worship, plus June VBS & family events",
                },
                {
                  label: "ONLINE",
                  value: "Livestreamed every Sunday at 10:30 AM on Facebook",
                  link: { text: "Watch Live", href: SITE.facebookUrl, external: true },
                },
                {
                  label: "QUESTIONS",
                  value: `${SITE.phone} · ${SITE.email}`,
                  link: { text: "Contact Us", href: "/contact", external: false },
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-3 text-xs font-bold tracking-[0.14em] uppercase text-soft">
                    {row.label}
                  </span>
                  <div className="sm:col-span-9 text-base text-ink flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span>{row.value}</span>
                    {row.link &&
                      (row.link.external ? (
                        <a
                          href={row.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-crimson font-semibold underline underline-offset-4 text-sm"
                        >
                          {row.link.text} ↗
                        </a>
                      ) : (
                        <Link
                          href={row.link.href}
                          className="text-crimson font-semibold underline underline-offset-4 text-sm"
                        >
                          {row.link.text} →
                        </Link>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
