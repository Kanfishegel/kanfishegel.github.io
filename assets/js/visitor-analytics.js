(() => {
  "use strict";
  const host = "https://kanfishegel.github.io";
  const origin = document.currentScript?.dataset.origin;
  if (!origin || location.origin !== host) return;
  if (navigator.globalPrivacyControl === true || navigator.doNotTrack === "1") return;
  const path = location.pathname.replace(/\/{2,}/g, "/").replace(/\/index\.html$/, "/").replace(/\/?$/, "/");
  if (!["/", "/writingtalks/", "/experences/"].includes(path)) return;

  function record() {
    const endpoint = new URL("/visit", origin);
    if (endpoint.protocol !== "https:") return;
    fetch(endpoint, {
      method: "POST", credentials: "omit", referrerPolicy: "no-referrer",
      headers: { "Content-Type": "application/json" }, body: JSON.stringify({path}),
      keepalive: true, redirect: "error"
    }).catch(() => {});
  }
  if (document.prerendering) document.addEventListener("prerenderingchange", record, { once: true });
  else record();
})();
