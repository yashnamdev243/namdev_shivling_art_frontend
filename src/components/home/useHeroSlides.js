import { useQuery } from "@tanstack/react-query";
import { API_BASE_URL, ENDPOINTS } from "../../config/api";
import { joinApiPath, normalizeHeroSlides } from "./heroSlides";

export const HERO_SLIDES_QUERY_KEY = ["hero-slides"];

export function useHeroSlides() {
  const endpoint = ENDPOINTS.heroSlides?.list || "/hero-slides";

  const { data, isLoading, isError } = useQuery({
    queryKey: HERO_SLIDES_QUERY_KEY,
    queryFn: async ({ signal }) => {
      const response = await fetch(joinApiPath(API_BASE_URL, endpoint), {
        method: "GET",
        headers: { Accept: "application/json" },
        credentials: "omit",
        signal,
      });
      if (!response.ok) throw new Error("Failed to load homepage slides");
      return normalizeHeroSlides(await response.json());
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
    refetchOnWindowFocus: true,
    retry: 1,
  });

  return {
    slides: Array.isArray(data) ? data : [],
    status: isLoading ? "loading" : isError ? "error" : "success",
  };
}
