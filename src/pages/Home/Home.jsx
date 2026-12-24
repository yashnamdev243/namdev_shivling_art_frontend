// import Hero from "../../components/home/Hero";
// import Categories from "../../components/home/Categories";
// import FeaturedProducts from "../../components/home/FeaturedProducts";
// import WhyChooseUs from "../../components/home/WhyChooseUs";
// import AboutSection from "../../components/home/AboutSection";
// import GallerySection from "../../components/home/GallerySection";
// import Testimonials from "../../components/home/Testimonials";
// import ContactCTA from "../../components/home/ContactCTA";
// import Seo from "../../components/common/Seo";
// import { SEO_CONTENT } from "../../config/content";
// import { useContent } from "../../context/LanguageContext";
// import { SITE } from "../../config/constants";

// export default function Home() {
//   const seo = useContent(SEO_CONTENT.home);
//   return (
//     <>
//       <Seo
//         title={seo.title}
//         description={seo.description}
//         keywords={seo.keywords}
//         path="/"
//         schema={[
//           {
//             "@context": "https://schema.org",
//             "@type": "Organization",
//             name: SITE.name,
//             url: SITE.url,
//             logo: `${SITE.url}/NamdevLogo.webp`,
//             address: {
//               "@type": "PostalAddress",
//               streetAddress: "Post Mardana",
//               addressLocality: "Mardana",
//               addressRegion: "Madhya Pradesh",
//               postalCode: "451113",
//               addressCountry: "IN",
//             },
//           },
//         ]}
//       />

//       <main className="relative overflow-hidden bg-gradient-to-b from-[#FBF7EF] via-white to-[#F5F0E6]">
//         {/* Ambient background — depth, not decoration */}
//         <div className="pointer-events-none absolute inset-0 overflow-hidden">
//           <div className="absolute -left-40 -top-40 h-72 w-72 rounded-full bg-[#D4AF6A]/[0.07] blur-3xl sm:h-96 sm:w-96" />
//           <div className="absolute -right-40 top-1/3 h-72 w-72 rounded-full bg-[#C9A227]/[0.06] blur-3xl sm:h-[420px] sm:w-[420px]" />
//           <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#E8DCC4]/[0.10] blur-3xl sm:h-80 sm:w-80" />
//         </div>

//         <div className="relative z-10">
//           <Hero />

//           <section className="bg-[#FBF7EF] py-14 sm:py-20 lg:py-24">
//             <Categories />
//           </section>

//           <section className="bg-white py-14 sm:py-20 lg:py-24">
//             <FeaturedProducts />
//           </section>

//           <section className="relative bg-[#F7F2E7] py-14 sm:py-20 lg:py-24">
//             <div
//               aria-hidden="true"
//               className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF6A]/30 to-transparent"
//             />
//             <WhyChooseUs />
//           </section>

//           <section className="relative overflow-hidden bg-[#FBF7EF] py-14 sm:py-20 lg:py-24">
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute right-[-10%] top-1/4 h-80 w-80 rounded-full bg-[#D4AF6A]/[0.06] blur-3xl"
//             />
//             <AboutSection />
//           </section>

//           <section className="bg-white py-14 sm:py-20 lg:py-24">
//             <GallerySection />
//           </section>

//           <section className="relative bg-[#F7F2E7] py-14 sm:py-20 lg:py-24">
//             <div
//               aria-hidden="true"
//               className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF6A]/30 to-transparent"
//             />
//             <Testimonials />
//           </section>

//           <ContactCTA />
//         </div>
//       </main>
//     </>
//   );
// }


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

/* ================= SECTION DIVIDER ================= */

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative flex w-full items-center justify-center"
    >
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#D4AF6A]/30 to-transparent" />

      <div className="relative flex items-center gap-2 bg-[#FBF7EF] px-4">
        <span className="h-1 w-1 rotate-45 bg-[#D4AF6A]/50" />

        <span className="h-2 w-2 rotate-45 border border-[#A8823C]/60 bg-[#D4AF6A]/20" />

        <span className="h-1 w-1 rotate-45 bg-[#D4AF6A]/50" />
      </div>
    </div>
  );
}

/* ================= SECTION WRAPPER ================= */

function HomeSection({
  children,
  className = "",
  divider = false,
  id,
}) {
  return (
    <div
      id={id}
      className={`relative isolate scroll-mt-24 ${className}`}
    >
      {divider && <SectionDivider />}

      {children}
    </div>
  );
}

/* ================= HOME PAGE ================= */

export default function Home() {
  const seo = useContent(SEO_CONTENT.home);

  return (
    <>
      {/* ================= SEO ================= */}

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

      {/* ================= MAIN HOME ================= */}

      <main className="relative isolate min-h-screen w-full overflow-x-clip bg-[#FBF7EF]">

        {/* Global Ambient Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -left-48 top-[8%] h-[400px] w-[400px] rounded-full bg-[#D4AF6A]/[0.08] blur-[150px]" />

          <div className="absolute -right-48 top-[32%] h-[450px] w-[450px] rounded-full bg-[#A8823C]/[0.06] blur-[150px]" />

          <div className="absolute -left-40 top-[65%] h-[400px] w-[400px] rounded-full bg-[#D4AF6A]/[0.07] blur-[150px]" />

          <div className="absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#E8DCC4]/[0.15] blur-[150px]" />
        </div>

        {/* ================= HERO ================= */}

        <HomeSection id="home-hero">
          <Hero />
        </HomeSection>

        {/* ================= CATEGORIES ================= */}

        <HomeSection
          id="categories"
          divider
          className="bg-gradient-to-b from-[#FBF7EF] to-[#F7F0E4]"
        >
          <Categories />
        </HomeSection>

        {/* ================= FEATURED PRODUCTS ================= */}

        <HomeSection
          id="featured-products"
          className="bg-gradient-to-b from-[#F7F0E4] via-[#FFFCF7] to-[#FBF7EF]"
        >
          <FeaturedProducts />
        </HomeSection>

        {/* ================= WHY CHOOSE US ================= */}

        <HomeSection
          id="why-choose-us"
          divider
          className="bg-[#FBF7EF]"
        >
          <WhyChooseUs />
        </HomeSection>

        {/* ================= ABOUT ================= */}

        <HomeSection
          id="about-us"
          className="bg-gradient-to-b from-[#FBF7EF] via-[#F5EDDF] to-[#FBF7EF]"
        >
          <AboutSection />
        </HomeSection>

        {/* ================= GALLERY ================= */}

        <HomeSection
          id="gallery"
          divider
          className="bg-gradient-to-b from-[#FBF7EF] via-[#FFFCF7] to-[#FBF7EF]"
        >
          <GallerySection />
        </HomeSection>

        {/* ================= TESTIMONIALS ================= */}

        <HomeSection
          id="testimonials"
          className="bg-gradient-to-b from-[#FBF7EF] via-[#F3EBDD] to-[#FBF7EF]"
        >
          <Testimonials />
        </HomeSection>

        {/* ================= CONTACT CTA ================= */}

        <HomeSection
          id="contact-us"
          className="bg-[#FBF7EF]"
        >
          <ContactCTA />
        </HomeSection>
      </main>
    </>
  );
}