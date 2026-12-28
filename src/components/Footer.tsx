"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Moon, Sun, ExternalLink } from "lucide-react";
import { SITE } from "@/data/site";

export function Footer() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("tfcc-theme");
    if (saved === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      setDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    if (next) {
      document.documentElement.setAttribute("data-theme", "dark");
      window.localStorage.setItem("tfcc-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
      window.localStorage.setItem("tfcc-theme", "light");
    }
  };

  return (
    <footer className="bg-[#1d211e] text-[#d8d6cf] text-[15px]">
      <div className="max-w-[1240px] mx-auto px-5 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand & Logistics */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <img
                src="/images/logo.png"
                alt={SITE.name}
                className="h-11 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <div className="space-y-1 text-sm text-[#c7c5be] leading-relaxed">
              <p className="font-semibold text-white">{SITE.serviceTime}</p>
              <p>{SITE.fullAddress}</p>
              <p>Mailing: {SITE.mailingAddress}</p>
              <p className="pt-1">
                <a
                  href={SITE.phoneHref}
                  className="hover:text-white underline underline-offset-4"
                >
                  {SITE.phone}
                </a>{" "}
                ·{" "}
                <a
                  href={SITE.emailHref}
                  className="hover:text-white underline underline-offset-4"
                >
                  {SITE.email}
                </a>
              </p>
            </div>
            <p className="text-xs text-[#9c9b95] pt-1">
              Member of the National Association of Congregational Christian
              Churches (NACCC) · Serving Toulon since 1846.
            </p>
          </div>

          {/* Column 1: VISIT */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-[#9c9b95] mb-4">
              Visit
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/visit" className="hover:text-white transition-colors">
                  Plan Your Visit
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About &amp; Heritage
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-white transition-colors">
                  Events &amp; Calendar
                </Link>
              </li>
              <li>
                <Link href="/visit#faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: CONNECT & GROW */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-[#9c9b95] mb-4">
              Connect &amp; Grow
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/ministries"
                  className="hover:text-white transition-colors"
                >
                  Ministries &amp; Groups
                </Link>
              </li>
              <li>
                <Link
                  href="/ministries#kids"
                  className="hover:text-white transition-colors"
                >
                  Kids &amp; VBS
                </Link>
              </li>
              <li>
                <Link
                  href="/ministries#youth-young-adults"
                  className="hover:text-white transition-colors"
                >
                  Y&amp;Y Bible Study
                </Link>
              </li>
              <li>
                <Link
                  href="/ministries#men-of-fire"
                  className="hover:text-white transition-colors"
                >
                  Men of Fire
                </Link>
              </li>
              <li>
                <Link
                  href="/ministries#missions"
                  className="hover:text-white transition-colors"
                >
                  Missions &amp; Outreach
                </Link>
              </li>
              <li>
                <Link href="/give" className="hover:text-white transition-colors">
                  Give
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: WATCH & CARE */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-[#9c9b95] mb-4">
              Watch &amp; Care
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/messages"
                  className="hover:text-white transition-colors"
                >
                  Watch &amp; Messages
                </Link>
              </li>
              <li>
                <Link
                  href="/beliefs"
                  className="hover:text-white transition-colors"
                >
                  What We Believe
                </Link>
              </li>
              <li>
                <Link
                  href="/ministries#choir-music"
                  className="hover:text-white transition-colors"
                >
                  Choir &amp; Music
                </Link>
              </li>
              <li>
                <Link
                  href="/contact#prayer"
                  className="hover:text-white transition-colors"
                >
                  Prayer &amp; Care
                </Link>
              </li>
              <li>
                <Link
                  href="/search"
                  className="hover:text-white transition-colors"
                >
                  Search
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-wrap items-center justify-between gap-4 text-xs text-[#9c9b95]">
          <p>
            © {new Date().getFullYear()} {SITE.name} · Toulon, Illinois
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={toggleDarkMode}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-[#d8d6cf] hover:text-white hover:border-white/35 transition-colors cursor-pointer"
            >
              {darkMode ? (
                <Sun className="w-3.5 h-3.5 text-gold" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
              <span>Dark mode: {darkMode ? "On" : "Off"}</span>
            </button>
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              Facebook
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={SITE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              Directions
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
