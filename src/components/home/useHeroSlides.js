import { useEffect, useState } from "react";
import { API_BASE_URL, ENDPOINTS } from "../../config/api";
import { joinApiPath, normalizeHeroSlides } from "./heroSlides";

// The endpoint is public. No customer/admin JWT or extra API-client import is needed.
export function useHeroSlides() {
  const [slides, setSlides] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const endpoint = ENDPOINTS.heroSlides?.list || "/hero-slides";

    async function load() {
      try {
        const response = await fetch(joinApiPath(API_BASE_URL, endpoint), {
          method: "GET",
          headers: { Accept: "application/json" },
          credentials: "omit",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Failed to load homepage slides");
        const result = normalizeHeroSlides(await response.json());
        if (active) {
          setSlides(result);
          setStatus("success");
        }
      } catch {
        if (active) {
          // Preserve the static image instead of showing a broken/blank homepage.
          setStatus("error");
        }
      } finally {
        clearTimeout(timer);
      }
    }

    load();
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return { slides, status };
}
