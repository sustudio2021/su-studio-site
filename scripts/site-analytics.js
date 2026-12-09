import { analyticsAllowed } from "./site-consent.js";

const productionOrigin = "https://sustudio2021.com";
const sourcePage = window.location.pathname
  .replace(/\/$/, "")
  .replace(/\.html$/, "")
  .replace(/^\/index$/, "") || "/";

export function trackSiteEvent(name, parameters) {
  if (!analyticsAllowed()) return;
  try {
    window.gtag?.("event", name, {
      source_page: sourcePage,
      ...parameters,
      // Keep query strings, fragments and external referrers out of these events.
      page_location: productionOrigin + sourcePage,
      page_referrer: "",
    });
  } catch {
    // Analytics is optional and must never interrupt the interaction.
  }
}

function trackLink(event) {
  if (!event.isTrusted || !(event.target instanceof Element)) return;
  const link = event.target.closest("a[href]");
  if (!link) return;

  const destination = new URL(link.href, window.location.href);
  let name;
  if (destination.origin === window.location.origin && destination.pathname === "/estimate" && sourcePage !== "/estimate") {
    name = "estimate_entry_click";
  } else if (destination.protocol === "mailto:") {
    name = "email_contact_click";
  } else if (destination.protocol === "https:" && ["lin.ee", "line.me", "www.line.me"].includes(destination.hostname)) {
    name = "line_contact_click";
  } else {
    return;
  }

  const regions = [
    [".mobile-nav-links", "mobile_menu"],
    [".site-nav", "desktop_nav"],
    [".site-footer", "footer"],
    [".talk", "podcast_talk"],
    ["#quote", "estimate_summary"],
  ];
  const linkLocation = regions.find(([selector]) => link.closest(selector))?.[1] || "page_content";
  trackSiteEvent(name, { link_location: linkLocation });
}

document.addEventListener("click", trackLink, { capture: true });
document.addEventListener("auxclick", event => {
  if (event.button === 1) trackLink(event);
}, { capture: true });
