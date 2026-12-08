import { useEffect, useState } from "react";

const COUNTER_NAMESPACE = "mahmoud-aidia-portfolio";
const COUNTER_KEY = "visitors";
const SESSION_KEY = "portfolio_visit_counted";
const CACHE_KEY = "portfolio_visitor_count_cache";

let inflightRequest = null;

async function fetchVisitorCount() {
  const alreadyCounted = window.sessionStorage.getItem(SESSION_KEY) === "1";
  const endpoint = alreadyCounted ? "get" : "hit";
  const baseUrl = `https://abacus.jasoncameron.dev`;

  let response = await fetch(
    `${baseUrl}/${endpoint}/${COUNTER_NAMESPACE}/${COUNTER_KEY}`
  );

  if (!response.ok && endpoint === "get" && response.status === 404) {
    response = await fetch(
      `${baseUrl}/hit/${COUNTER_NAMESPACE}/${COUNTER_KEY}`
    );
  }

  if (!response.ok) {
    throw new Error(`Visitor counter request failed (${response.status})`);
  }

  const data = await response.json();
  if (typeof data?.value !== "number") {
    throw new Error("Invalid visitor counter payload");
  }

  window.sessionStorage.setItem(SESSION_KEY, "1");
  window.localStorage.setItem(CACHE_KEY, String(data.value));
  return data.value;
}

/**
 * Tracks and returns the portfolio's visitor count using the Abacus counter API,
 * deduplicated per browser session with local cache fallback.
 */
export function useVisitorCount() {
  const [count, setCount] = useState(() => {
    if (typeof window === "undefined") return null;
    const cached = Number(window.localStorage.getItem(CACHE_KEY));
    return Number.isFinite(cached) && cached > 0 ? cached : null;
  });

  useEffect(() => {
    let active = true;

    if (!inflightRequest) {
      inflightRequest = fetchVisitorCount().finally(() => {
        inflightRequest = null;
      });
    }

    inflightRequest
      .then((value) => {
        if (active) setCount(value);
      })
      .catch(() => {
        if (active) {
          setCount((prev) => prev ?? 1);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return count;
}
