import { useEffect } from "react";

export function useCleanOpenBotUrl() {
  useEffect(() => {
    const url = new URL(window.location.href);
    const params = url.searchParams;
    if (params.get("utm_source")?.trim().toLowerCase() !== "openbot") return;

    for (const key of [...params.keys()]) {
      if (key.startsWith("utm_")) params.delete(key);
    }

    // Netlify forwards the original query when a redirect destination has no query.
    window.history.replaceState(window.history.state, "", url);
  }, []);
}
