import Hero from "../../components/home/Hero";
import Categories from "../../components/home/Categories";
import FeaturedProducts from "../../components/home/FeaturedProducts";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import AboutSection from "../../components/home/AboutSection";
import GallerySection from "../../components/home/GallerySection";
import Testimonials from "../../components/home/Testimonials";
import ContactCTA from "../../components/home/ContactCTA";
import Seo from "../../components/common/Seo";
import { SEO_CONTENT } from "../../config/content";
import { useContent } from "../../context/LanguageContext";
import { SITE } from "../../config/constants";

export default function Home() {
  const seo = useContent(SEO_CONTENT.home);
  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path="/"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE.name,
            url: SITE.url,
            logo: `${SITE.url}/NamdevLogo.webp`,
            address: {
              "@type": "PostalAddress",
              streetAddress: "Post Mardana",
              addressLocality: "Mardana",
              addressRegion: "Madhya Pradesh",
              postalCode: "451113",
              addressCountry: "IN",
            },
          },
        ]}
      />

      <main className="relative overflow-hidden bg-gradient-to-b from-[#FBF7EF] via-white to-[#F5F0E6]">
        {/* Ambient background — depth, not decoration */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 -top-40 h-72 w-72 rounded-full bg-[#D4AF6A]/[0.07] blur-3xl sm:h-96 sm:w-96" />
          <div className="absolute -right-40 top-1/3 h-72 w-72 rounded-full bg-[#C9A227]/[0.06] blur-3xl sm:h-[420px] sm:w-[420px]" />
          <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#E8DCC4]/[0.10] blur-3xl sm:h-80 sm:w-80" />
        </div>

        <div className="relative z-10">
          <Hero />

          <section className="bg-[#FBF7EF] py-14 sm:py-20 lg:py-24">
            <Categories />
          </section>

          <section className="bg-white py-14 sm:py-20 lg:py-24">
            <FeaturedProducts />
          </section>

          <section className="relative bg-[#F7F2E7] py-14 sm:py-20 lg:py-24">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF6A]/30 to-transparent"
            />
            <WhyChooseUs />
          </section>

          <section className="relative overflow-hidden bg-[#FBF7EF] py-14 sm:py-20 lg:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[-10%] top-1/4 h-80 w-80 rounded-full bg-[#D4AF6A]/[0.06] blur-3xl"
            />
            <AboutSection />
          </section>

          <section className="bg-white py-14 sm:py-20 lg:py-24">
            <GallerySection />
          </section>

          <section className="relative bg-[#F7F2E7] py-14 sm:py-20 lg:py-24">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF6A]/30 to-transparent"
            />
            <Testimonials />
          </section>

          <ContactCTA />
        </div>
      </main>
    </>
  );
}