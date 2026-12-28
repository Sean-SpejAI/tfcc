"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Search,
  ArrowRight,
  ExternalLink,
  MapPin,
  Clock,
  Phone,
} from "lucide-react";
import { SITE } from "@/data/site";

const DRAWER_GROUPS = [
  {
    heading: "Visit",
    links: [
      { label: "Plan Your Visit", href: "/visit" },
      { label: "About & 180-Year Heritage", href: "/about" },
      { label: "Events & Calendar", href: "/events" },
      { label: "FAQ", href: "/visit#faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Connect & Grow",
    links: [
      { label: "All Ministries & Groups", href: "/ministries" },
      { label: "Kids & Vacation Bible School", href: "/ministries#kids" },
      { label: "Y&Y Bible Study (Youth & Young Adults)", href: "/ministries#youth-young-adults" },
      { label: "Men of Fire", href: "/ministries#men-of-fire" },
      { label: "Adult Choir & Music", href: "/ministries#choir-music" },
      { label: "Missions & Outreach", href: "/ministries#missions" },
    ],
  },
  {
    heading: "Watch, Beliefs & Care",
    links: [
      { label: "Watch & Messages", href: "/messages" },
      { label: "What We Believe", href: "/beliefs" },
      { label: "Confidential Prayer & Care", href: "/contact#prayer" },
      { label: "Give", href: "/give" },
      { label: "Search Site", href: "/search" },
    ],
  },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(SITE.announcement.enabled);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      {bannerOpen && (
        <div className="bg-gold text-[#1d211e] text-sm font-medium">
          <div className="max-w-[1240px] mx-auto px-5 py-2.5 flex items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="inline-block rounded-full bg-[#1d211e] text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5">
                {SITE.announcement.label}
              </span>
              <span>{SITE.announcement.message}</span>
              <Link
                href={SITE.announcement.ctaHref}
                className="underline underline-offset-4 font-bold inline-flex items-center gap-1 hover:opacity-80"
              >
                {SITE.announcement.ctaLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setBannerOpen(false)}
              aria-label="Dismiss announcement"
              className="p-1 rounded-full hover:bg-black/10 transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-md border-b border-line/70">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-5 h-[72px] sm:h-[78px] flex items-center justify-between gap-2 sm:gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 shrink min-w-0 group"
            aria-label={`${SITE.name} — Home`}
          >
            <img
              src="/images/logo.png"
              alt={SITE.name}
              className="h-8 sm:h-11 w-auto max-w-[140px] sm:max-w-none object-contain [html[data-theme='dark']_&]:brightness-0 [html[data-theme='dark']_&]:invert"
            />
          </Link>

          <nav
            aria-label="Primary actions"
            className="flex items-center gap-1.5 sm:gap-3 shrink-0"
          >
            <Link
              href="/give"
              className="btn-pill btn-outline-ink whitespace-nowrap text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2"
            >
              Give
            </Link>
            <Link
              href="/visit"
              className="btn-pill btn-primary whitespace-nowrap text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5 shadow-sm"
            >
              Plan Your Visit
            </Link>
            <Link
              href="/search"
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-ink px-3 py-2 rounded-full hover:bg-stone transition-colors"
            >
              <Search className="w-4 h-4" />
              <span className="underline underline-offset-4 decoration-crimson decoration-2">
                Search
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="site-navigation-drawer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink px-2 sm:px-3 py-2 rounded-full hover:bg-stone transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Full-screen / Slide-over Editorial Navigation Drawer */}
      {menuOpen && (
        <div
          id="site-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setMenuOpen(false)}
          />
          <div className="relative z-10 w-full max-w-2xl bg-paper text-ink h-full overflow-y-auto shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between px-6 sm:px-10 h-[78px] border-b border-line">
                <span className="eyebrow eyebrow-crimson">Navigation</span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold px-3.5 py-2 rounded-full border border-line hover:bg-stone transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  Close
                </button>
              </div>

              <div className="px-6 sm:px-10 py-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                {DRAWER_GROUPS.map((group) => (
                  <div key={group.heading}>
                    <p className="eyebrow eyebrow-crimson mb-4">
                      {group.heading}
                    </p>
                    <ul className="space-y-2.5">
                      {group.links.map((item) => {
                        const active = pathname === item.href || pathname === `${item.href}/`;
                        return (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className={`group inline-flex items-center gap-2 text-lg font-medium transition-colors ${
                                active
                                  ? "text-crimson font-semibold"
                                  : "text-ink hover:text-crimson"
                              }`}
                            >
                              <span>{item.label}</span>
                              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}

                <div className="bg-stone rounded-2xl p-6 self-start">
                  <p className="eyebrow eyebrow-crimson mb-3">Sunday Morning</p>
                  <p className="font-display text-2xl mb-3">
                    Worship with us at 10:30 AM.
                  </p>
                  <div className="space-y-2 text-sm text-soft mb-5">
                    <p className="flex items-start gap-2">
                      <Clock className="w-4 h-4 mt-0.5 text-crimson shrink-0" />
                      <span>{SITE.serviceTime} · {SITE.serviceDuration}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 mt-0.5 text-crimson shrink-0" />
                      <span>{SITE.fullAddress}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <Phone className="w-4 h-4 mt-0.5 text-crimson shrink-0" />
                      <a href={SITE.phoneHref} className="underline">
                        {SITE.phone}
                      </a>
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <Link
                      href="/visit"
                      className="btn-pill btn-primary text-sm px-4 py-2"
                    >
                      Plan Your Visit
                    </Link>
                    <a
                      href={SITE.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-pill btn-outline-ink text-sm px-4 py-2"
                    >
                      Facebook Live
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-10 py-5 border-t border-line bg-stone/60 text-xs text-soft flex flex-wrap items-center justify-between gap-2">
              <span>Member of the NACCC & Midwest Association</span>
              <a
                href={SITE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink hover:text-crimson underline underline-offset-4"
              >
                facebook.com/fcctoulon
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
