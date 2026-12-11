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
    const endpoints = new Set([endpoint.href, "https://yanfei-zhu-visit-intake.pages.dev/visit"]);
    const options = { credentials: "omit", referrerPolicy: "no-referrer", redirect: "error" };
    const probes = typeof AbortController === "function" ? new AbortController() : null;
    let submitted = false;
    for (const url of endpoints) {
      fetch(url, { ...options, method: "HEAD", signal: probes?.signal }).then(response => {
        if (submitted || response.status !== 204) return;
        submitted = true;
        probes?.abort();
        return fetch(url, {
          ...options, method: "POST", keepalive: true,
          headers: { "Content-Type": "application/json" }, body: JSON.stringify({path}),
        });
      }).catch(() => {});
    }
  }
  if (document.prerendering) document.addEventListener("prerenderingchange", record, { once: true });
  else record();
})();
