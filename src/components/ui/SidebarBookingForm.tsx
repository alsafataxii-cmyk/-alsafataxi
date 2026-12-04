"use client";

import { useId, useState, type FormEvent } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const input =
  "w-full border border-white/15 bg-white px-3 py-2.5 text-sm text-brand-dark placeholder:text-brand-dark/40 focus:border-brand-gold focus:outline-none";
const label = "text-xs font-semibold uppercase tracking-wide text-white/70";

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

type Props = {
  // City shown in the heading and pre-filled as the pickup.
  city: string;
};

// Compact booking form for detail-page sidebars. Like /book, it has no
// backend: it opens WhatsApp with the details filled in.
export default function SidebarBookingForm({ city }: Props) {
  const id = useId();
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const lines = [
      `New booking request via alsafataxi.com (${city} page)`,
      `Name: ${text(formData, "name")}`,
      `Phone: ${text(formData, "phone")}`,
      `Pickup: ${text(formData, "pickup")}`,
      `Drop-off: ${text(formData, "dropoff")}`,
      `Date: ${text(formData, "date")}`,
      `Time: ${text(formData, "time")}`,
      `Passengers: ${text(formData, "passengers")}`,
      text(formData, "notes") ? `Notes: ${text(formData, "notes")}` : null,
    ].filter(Boolean);
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const f = (name: string) => `${id}-${name}`;

  return (
    <div className="bg-brand-dark p-6">
      <h3 className="text-lg font-semibold text-white">Book a Taxi in {city}</h3>
      <p className="mt-1 text-sm leading-relaxed text-white/70">
        Fill in your trip and send it to us on WhatsApp. We confirm the vehicle and the price
        before you travel.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor={f("name")} className={label}>Full name</label>
          <input id={f("name")} name="name" type="text" required autoComplete="name" className={input} />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor={f("phone")} className={label}>Phone / WhatsApp</label>
          <input id={f("phone")} name="phone" type="tel" required autoComplete="tel" className={input} />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor={f("pickup")} className={label}>Pickup</label>
          <input
            id={f("pickup")}
            name="pickup"
            type="text"
            required
            defaultValue={city}
            placeholder="Hotel, address or airport"
            className={input}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor={f("dropoff")} className={label}>Drop-off</label>
          <input
            id={f("dropoff")}
            name="dropoff"
            type="text"
            required
            placeholder="Where are you going?"
            className={input}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor={f("date")} className={label}>Date</label>
            <input id={f("date")} name="date" type="date" required className={input} />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor={f("time")} className={label}>Time</label>
            <input id={f("time")} name="time" type="time" required className={input} />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor={f("passengers")} className={label}>Passengers</label>
          <input
            id={f("passengers")}
            name="passengers"
            type="number"
            min={1}
            max={50}
            required
            defaultValue={1}
            className={input}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor={f("notes")} className={label}>Notes (optional)</label>
          <textarea
            id={f("notes")}
            name="notes"
            rows={2}
            placeholder="Flight number, luggage, return trip…"
            className={input}
          />
        </div>

        <button
          type="submit"
          className="mt-1 inline-flex w-full items-center justify-center gap-2 bg-brand-gold px-5 py-3 text-sm font-semibold text-brand-dark transition-colors hover:bg-white"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send Booking on WhatsApp
        </button>
        {sent ? (
          <p className="text-xs text-white/70" role="status">
            WhatsApp should have opened with your details. If it did not, call us below.
          </p>
        ) : null}
      </form>

      <a
        href={siteConfig.phoneHref}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        {siteConfig.phone}
      </a>
    </div>
  );
}
