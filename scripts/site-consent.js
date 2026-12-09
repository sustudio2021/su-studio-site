const productionOrigin = "https://sustudio2021.com";
const measurementId = "G-2XMYT4LN9Q";
const storageKey = "suStudioAnalyticsConsent:v1";
const disableKey = "ga-disable-" + measurementId;
const policyPage = /^\/privacy(?:\.html)?\/?$/.test(location.pathname);
let choice = getStoredChoice();
let tagInitialized = false;

function getStoredChoice() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === "accepted" || stored === "rejected") return stored;
  } catch {
    // Browsing and the current page's choice work without persistent storage.
  }
  return null;
}

export function analyticsAllowed() {
  return location.origin === productionOrigin && !policyPage && choice === "accepted";
}

function applyAnalyticsChoice() {
  window[disableKey] = !analyticsAllowed();
  if (!analyticsAllowed() || tagInitialized) return;

  tagInitialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.append(script);
}

function clearAnalyticsCookies() {
  try {
    for (const name of document.cookie.split(";").map(cookie => cookie.trim().split("=")[0])) {
      if (name !== "_ga" && !name.startsWith("_ga_")) continue;
      document.cookie = name + "=; Max-Age=0; Path=/";
      document.cookie = name + "=; Max-Age=0; Path=/; Domain=" + location.hostname;
    }
  } catch {
    // Storage may be unavailable. Analytics is disabled independently.
  }
}

applyAnalyticsChoice();

const footer = document.querySelector(".site-footer");
if (footer) {
  const policyLink = footer.querySelector(".site-footer-policy");
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "site-footer-consent";
  trigger.textContent = "Cookie 設定";
  trigger.setAttribute("aria-controls", "site-consent-panel");
  trigger.setAttribute("aria-expanded", "false");
  policyLink.before(trigger);

  const panel = document.createElement("section");
  panel.id = "site-consent-panel";
  panel.className = "site-consent-panel";
  panel.setAttribute("aria-labelledby", "site-consent-title");
  panel.innerHTML = `
    <div class="site-consent-copy">
      <h2 id="site-consent-title">網站分析 Cookie</h2>
      <p>經你同意後，我們使用 Google Analytics 了解網站使用情況。拒絕也可繼續瀏覽與估算。<a href="/privacy">隱私權政策</a></p>
    </div>
    <div class="site-consent-actions">
      <button type="button" data-choice="rejected">拒絕分析 Cookie</button>
      <button type="button" data-choice="accepted">接受分析 Cookie</button>
    </div>`;
  const spacer = document.createElement("div");
  spacer.setAttribute("aria-hidden", "true");
  document.body.append(spacer, panel);

  function updatePanel(open) {
    panel.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
  }

  const estimateBar = document.querySelector(".mobile-estimate");
  const layoutObserver = new ResizeObserver(() => {
    spacer.style.height = panel.hidden ? "" : panel.offsetHeight + "px";
    if (estimateBar) panel.style.bottom = estimateBar.offsetHeight + "px";
  });
  layoutObserver.observe(panel);
  if (estimateBar) layoutObserver.observe(estimateBar);
  let openedFromFooter = false;

  trigger.addEventListener("click", () => {
    updatePanel(panel.hidden);
    openedFromFooter = !panel.hidden;
    if (openedFromFooter) panel.querySelector("button").focus({ preventScroll: true });
  });

  panel.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    updatePanel(false);
    if (openedFromFooter) trigger.focus({ preventScroll: true });
    openedFromFooter = false;
  });

  panel.querySelectorAll("button[data-choice]").forEach(button => {
    button.addEventListener("click", () => {
      choice = button.dataset.choice;
      try { localStorage.setItem(storageKey, choice); } catch { /* Use the page's choice. */ }
      applyAnalyticsChoice();
      if (choice === "rejected") clearAnalyticsCookies();
      updatePanel(false);
      if (openedFromFooter) trigger.focus({ preventScroll: true });
      openedFromFooter = false;
    });
  });

  function syncStoredChoice() {
    const stored = getStoredChoice();
    if (stored === choice) return;
    choice = stored;
    applyAnalyticsChoice();
    if (choice !== "accepted") clearAnalyticsCookies();
    updatePanel(choice === null);
  }

  window.addEventListener("storage", event => {
    if (event.key === storageKey || event.key === null) syncStoredChoice();
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) syncStoredChoice();
  });
  updatePanel(choice === null);
}
