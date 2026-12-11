(() => {
  "use strict";
  const host = "https://kanfishegel.github.io";
  const panel = document.getElementById("visit-preference");
  if (!panel || location.origin !== host) return;
  const path = location.pathname.replace(/\/{2,}/g, "/").replace(/\/index\.html$/, "/").replace(/\/?$/, "/");
  if (!["/", "/writingtalks/", "/experences/"].includes(path)) return;
  const key = "yanfei-site-analytics-choice-v1";
  const controls = panel.querySelector("[data-controls]");
  const toggle = panel.querySelector("[data-toggle]");
  const status = panel.querySelector('[role="status"]');
  const privacySignal = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
  let storageAvailable = true;
  let declined = false;
  try { declined = localStorage.getItem(key) === "decline"; } catch { storageAvailable = false; }
  let recorded = false;

  function render() {
    toggle.hidden = privacySignal || !storageAvailable;
    toggle.textContent = declined ? "Turn analytics on in this browser" : "Turn analytics off in this browser";
    if (privacySignal) status.textContent = "Analytics are off because of your browser privacy settings.";
    else if (!storageAvailable) status.textContent = "Analytics are off for this page. Your browser could not save your preference.";
    else status.textContent = declined ? "Analytics are off." : "Analytics are on.";
  }

  function record() {
    if (recorded || privacySignal || !storageAvailable || declined || document.prerendering) return;
    recorded = true;
    const endpoint = new URL("/visit", panel.dataset.origin);
    if (endpoint.protocol !== "https:") return;
    fetch(endpoint, {
      method: "POST", credentials: "omit", referrerPolicy: "no-referrer",
      headers: { "Content-Type": "application/json" }, body: JSON.stringify({path}),
      keepalive: true, redirect: "error"
    }).catch(() => {});
  }
  toggle.addEventListener("click", () => {
    if (privacySignal || !storageAvailable) return;
    declined = !declined;
    try { localStorage.setItem(key, declined ? "decline" : "allow"); } catch { storageAvailable = false; }
    render();
    record();
  });
  if (document.prerendering) document.addEventListener("prerenderingchange", record, { once: true });
  controls.hidden = false;
  render();
  record();
})();
