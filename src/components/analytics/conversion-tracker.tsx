"use client";

// Conversion events for the site loop (~/prism/site-loop). Added 2026-11-20.
// One listener for the whole site, so new pages are covered without edits.
// Events land in Umami (stats.prismaiconsultants.com) and site_loop.py reads them
// to judge whether a change helped. Event names are a contract with
// ~/prism/site-loop/sites.json: rename here = rename there.
//   booked_call        Calendly says a meeting was booked (the real conversion)
//   calendly_time      visitor picked a time in Calendly (one step before booking)
//   cta_calendly       click on a Calendly link
//   cta_contact        click on a /contact link
//   cta_phone          click on a tel: link
//   cta_email          click on a mailto: link
//   form_submit        any form submitted (contact, email capture, referral, scorecard)

import { useEffect } from "react";

type Umami = { track: (name: string, data?: Record<string, string>) => void };

function track(name: string, data: Record<string, string> = {}) {
  const u = (window as unknown as { umami?: Umami }).umami;
  if (u && typeof u.track === "function") {
    u.track(name, { page: window.location.pathname, ...data });
  }
}

export function ConversionTracker() {
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (typeof e.origin !== "string" || !e.origin.endsWith("calendly.com")) return;
      const ev = (e.data && (e.data as { event?: string }).event) || "";
      if (ev === "calendly.event_scheduled") track("booked_call");
      else if (ev === "calendly.date_and_time_selected") track("calendly_time");
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") || "";
      if (!href) return;
      const label = (a?.textContent || "").trim().slice(0, 60);
      if (href.includes("calendly.com")) track("cta_calendly", { label });
      else if (href === "/contact" || href.startsWith("/contact#") || href.startsWith("/contact?")) track("cta_contact", { label });
      else if (href.startsWith("tel:")) track("cta_phone", { label });
      else if (href.startsWith("mailto:")) track("cta_email", { label });
    };
    const onSubmit = (e: SubmitEvent) => {
      const f = e.target as HTMLFormElement | null;
      track("form_submit", { form: f?.id || f?.getAttribute("name") || f?.getAttribute("action") || "form" });
    };
    window.addEventListener("message", onMessage);
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      window.removeEventListener("message", onMessage);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
    };
  }, []);
  return null;
}
