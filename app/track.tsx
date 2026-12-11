"use client";

import { useEffect } from "react";

/**
 * The same visit tracker as the other Growna demos (our own Google Sheet). Links carry
 * ?v=<name>; visiting once with ?me=1 excludes your own device. The storage keys match the
 * real estate demos, so one ?me=1 on demos.growna.ai covers every demo there.
 * Only runs on growna hosts, so the GitHub Pages copy stays quiet.
 */
const TRACK_URL =
  "https://script.google.com/macros/s/AKfycbwY296a7gVMu6rvEfMz94zhsczInNLlhnh0RkESPBY0zXySVPY7eDPb7AjRW1qtUWOZkw/exec";

export function Track({ site }: { site: string }) {
  useEffect(() => {
    if (!/growna/.test(location.hostname)) return;
    const q = new URLSearchParams(location.search);
    const ls = window.localStorage;
    try {
      if (q.get("me") === "1") ls.setItem("kb-me", "1");
      if (q.get("me") === "0") ls.removeItem("kb-me");
      if (q.get("v")) ls.setItem("kb-who", q.get("v")!.slice(0, 60));
      if (ls.getItem("kb-me") === "1") return;
    } catch {}
    let who = "unknown";
    try {
      who = ls.getItem("kb-who") || "unknown";
    } catch {}
    const send = (ev: string, secs?: number) => {
      const p = new URLSearchParams({
        who,
        site,
        page: "index.html" + location.hash,
        ev,
        lang: "en",
        scr: `${screen.width}x${screen.height}`,
        ref: ev === "view" ? document.referrer : "",
      });
      if (secs) p.set("secs", String(secs));
      try {
        fetch(`${TRACK_URL}?${p}`, { mode: "no-cors", keepalive: true });
      } catch {}
    };
    let shown = Date.now();
    let visible = 0;
    let sent = false;
    const onVis = () => {
      if (document.visibilityState === "hidden") {
        visible += Date.now() - shown;
        if (!sent) {
          sent = true;
          send("leave", Math.round(visible / 1000));
        }
      } else {
        shown = Date.now();
        sent = false;
      }
    };
    const onHide = () => {
      if (sent) return;
      if (document.visibilityState !== "hidden") visible += Date.now() - shown;
      sent = true;
      send("leave", Math.round(visible / 1000));
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", onHide);
    send("view");
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", onHide);
    };
  }, [site]);
  return null;
}
