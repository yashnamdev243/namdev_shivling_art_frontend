import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import HeroSliderAdmin from "../Hero/HeroSliderAdmin";
import api from "../../api/axios";
import { ENDPOINTS, FILE_BASE_URL } from "../../config/api";
import { HERO_SLIDES_QUERY_KEY } from "../home/useHeroSlides";

export default function AdminHeroSliderPage() {
  const queryClient = useQueryClient();
  const handleSlidesChanged = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: HERO_SLIDES_QUERY_KEY });
  }, [queryClient]);

  return (
    <HeroSliderAdmin
      client={api}
      mediaOrigin={FILE_BASE_URL}
      endpoint={ENDPOINTS.heroSlides.adminList}
      onSlidesChanged={handleSlidesChanged}
    />
  );
}
