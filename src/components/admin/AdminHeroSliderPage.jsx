import HeroSliderAdmin from "../Hero/HeroSliderAdmin";
import api from "../../api/axios";
import { ENDPOINTS, FILE_BASE_URL } from "../../config/api";

export default function AdminHeroSliderPage() {
  return (
    <HeroSliderAdmin
      client={api}
      mediaOrigin={FILE_BASE_URL}
      endpoint={ENDPOINTS.heroSlides.adminList}
    />
  );
}