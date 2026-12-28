"use client";

import { useState } from "react";
import { CheckCircle2, Lock, Send } from "lucide-react";
import { SITE } from "@/data/site";

interface FormProps {
  mode: "visit" | "prayer" | "contact";
}

export function ChurchForm({ mode }: FormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [extra, setExtra] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    const subjectMap = {
      visit: `Plan a Visit: ${name}`,
      prayer: `Confidential Prayer Request: ${name || "Church Friend"}`,
      contact: `Website Message from ${name}`,
    };
    const bodyText = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n${
      extra ? `Details: ${extra}\n` : ""
    }\nMessage:\n${message}`;
    const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subjectMap[mode]
    )}&body=${encodeURIComponent(bodyText)}`;

    return (
      <div className="rounded-2xl bg-cream border border-line p-8 space-y-4">
        <div className="inline-flex items-center gap-2 text-teal font-semibold text-sm">
          <CheckCircle2 className="w-5 h-5" />
          <span>Thank you — we’d love to connect with you!</span>
        </div>
        <h3 className="font-display text-2xl sm:text-3xl text-ink">
          {mode === "visit" && "We’re looking forward to meeting you."}
          {mode === "prayer" && "Your prayer request is ready to send."}
          {mode === "contact" && "Thanks for reaching out."}
        </h3>
        <p className="text-soft text-base">
          To deliver your note directly to the church office right away, click
          below to open it in your email app—or call us anytime at{" "}
          <a href={SITE.phoneHref} className="underline font-semibold text-ink">
            {SITE.phone}
          </a>
          .
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href={mailtoHref} className="btn-pill btn-primary text-sm px-5 py-2.5">
            <Send className="w-4 h-4" />
            Send via Email ({SITE.email})
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setPhone("");
              setExtra("");
              setMessage("");
            }}
            className="btn-pill btn-outline-ink text-sm px-5 py-2.5 cursor-pointer"
          >
            Write another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-cream border border-line p-6 sm:p-8 space-y-5 shadow-xs"
    >
      {mode === "prayer" && (
        <div className="flex items-start gap-2.5 rounded-xl bg-stone/80 px-4 py-3 text-sm text-soft">
          <Lock className="w-4 h-4 text-crimson mt-0.5 shrink-0" />
          <span>
            <strong>Private &amp; confidential:</strong> Prayer requests are
            shared only with Pastor Warton and our Board of Deacons—never posted
            publicly on our website.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-ink mb-1.5">
            Your Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="First & last name"
            className="w-full rounded-xl border border-line bg-paper px-4 py-2.5 text-base text-ink placeholder:text-soft/60"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-ink mb-1.5">
            Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-line bg-paper px-4 py-2.5 text-base text-ink placeholder:text-soft/60"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-ink mb-1.5">
            Phone (optional)
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(309) 555-0123"
            className="w-full rounded-xl border border-line bg-paper px-4 py-2.5 text-base text-ink placeholder:text-soft/60"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-ink mb-1.5">
            {mode === "visit"
              ? "When are you planning to visit?"
              : mode === "prayer"
              ? "Would you like a pastor or deacon to follow up?"
              : "Topic"}
          </label>
          {mode === "visit" ? (
            <input
              type="text"
              value={extra}
              onChange={(e) => setExtra(e.target.value)}
              placeholder="e.g., This Sunday, next month"
              className="w-full rounded-xl border border-line bg-paper px-4 py-2.5 text-base text-ink placeholder:text-soft/60"
            />
          ) : mode === "prayer" ? (
            <select
              value={extra}
              onChange={(e) => setExtra(e.target.value)}
              className="w-full rounded-xl border border-line bg-paper px-4 py-2.5 text-base text-ink"
            >
              <option value="Pray only — no call needed">
                Pray for me — no call needed
              </option>
              <option value="Yes, please have Pastor Warton or a Deacon reach out">
                Yes, please reach out to me
              </option>
              <option value="Hospital / home visit requested">
                I’d appreciate a pastoral visit
              </option>
            </select>
          ) : (
            <select
              value={extra}
              onChange={(e) => setExtra(e.target.value)}
              className="w-full rounded-xl border border-line bg-paper px-4 py-2.5 text-base text-ink"
            >
              <option value="General question">General question</option>
              <option value="Y&Y Bible Study / Men of Fire">
                Y&amp;Y Bible Study / Men of Fire
              </option>
              <option value="Adult Choir & Music">Adult Choir &amp; Music</option>
              <option value="Missions & Outreach">Missions &amp; Outreach</option>
              <option value="Kids & VBS">Kids &amp; VBS</option>
            </select>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-ink mb-1.5">
          {mode === "visit"
            ? "Anything we can help you with? (Kids, accessibility, questions)"
            : mode === "prayer"
            ? "How can we pray for you? *"
            : "Your Message *"}
        </label>
        <textarea
          rows={4}
          required={mode !== "visit"}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            mode === "visit"
              ? "Let us know who’s coming with you or any questions you have..."
              : mode === "prayer"
              ? "Share as much or as little as you’d like..."
              : "How can we help?"
          }
          className="w-full rounded-xl border border-line bg-paper px-4 py-3 text-base text-ink placeholder:text-soft/60"
        />
      </div>

      <button
        type="submit"
        className="btn-pill btn-primary text-base px-7 py-3 cursor-pointer"
      >
        {mode === "visit" && "Let Us Know You’re Coming"}
        {mode === "prayer" && "Share Prayer Request"}
        {mode === "contact" && "Send Message"}
      </button>
    </form>
  );
}
