// import { Button, Skeleton } from "antd";
// import { motion } from "framer-motion";
// import { ArrowRightOutlined, WhatsAppOutlined } from "@ant-design/icons";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination } from "swiper/modules";
// import { Link } from "react-router-dom";

// import "swiper/css";
// import "swiper/css/pagination";
// import Container from "./Container";
// import { useRandomProducts } from "../../hooks/useProducts";
// import { FILE_BASE_URL } from "../../config/api";
// import { SITE } from "../../config/constants";
// import { HERO_CONTENT } from "../../config/content";
// import { useContent } from "../../context/LanguageContext";
// import { ROUTES } from "../../config/routes";
// import bgImage from "/shivling-background.webp";
// import { FaOm } from "react-icons/fa";

// const isVideoFile = (src) => Boolean(src) && /\.(mp4|webm|ogg|mov)$/i.test(src);

// export default function Hero({ staticImage = bgImage }) {
//   const { data, isLoading } = useRandomProducts(6);
//   // const slides = data?.products || [];
//   const slides = [];
//   const t = useContent(HERO_CONTENT);

//   return (
//     <section className="relative isolate min-h-[100svh] w-full overflow-hidden bg-[#15130F] pt-24 sm:h-screen sm:min-h-[700px] sm:pt-14">
//       <picture className="pointer-events-none absolute inset-0 z-0">
//         {/* Mobile Image */}
//         <source
//           media="(max-width: 639px)"
//           srcSet="/golden-hour-shiva-lingam-mobile.png"
//         />

//         {/* Tablet & Desktop Image */}
//         <img
//           src={staticImage}
//           alt=""
//           aria-hidden="true"
//           loading="eager"
//           fetchPriority="high"
//           className="h-full w-full object-cover object-center"
//         />
//       </picture>
//       <div className="absolute inset-0 z-[1]">
//         {isLoading && slides.length > 0 ? (
//           <div className="flex h-full w-full items-center justify-center bg-[#15130F]">
//             <Skeleton.Image
//               active
//               className="!h-full !w-full [&_.ant-skeleton-image]:!bg-[#1C1A17]"
//             />
//           </div>
//         ) : slides.length > 0 ? (
//           <Swiper
//             modules={[Autoplay, Pagination]}
//             autoplay={{ delay: 5000, disableOnInteraction: false }}
//             loop={slides.length > 1}
//             pagination={slides.length > 1 ? { clickable: true } : false}
//             style={{
//               "--swiper-pagination-color": "#D4AF6A",
//               "--swiper-pagination-bullet-inactive-color": "#F2E3C8",
//               "--swiper-pagination-bullet-inactive-opacity": "0.35",
//               "--swiper-pagination-bullet-size": "6px",
//               "--swiper-pagination-bullet-horizontal-gap": "4px",
//               "--swiper-pagination-bottom": "28px",
//             }}
//             className="h-full w-full"
//           >
//             {slides.map((item) => {
//               const src = `${FILE_BASE_URL}/uploads/${item.image}`;

//               return (
//                 <SwiperSlide key={item.id}>
//                   {isVideoFile(item.image) ? (
//                     <video
//                       autoPlay
//                       muted
//                       loop
//                       playsInline
//                       className="h-full w-full object-contain brightness-[0.92] contrast-[1.04] saturate-[0.96] sm:object-cover"
//                     >
//                       <source src={src} type="video/mp4" />
//                     </video>
//                   ) : (
//                     <img
//                       src={src}
//                       className="h-full w-full object-contain brightness-[0.92] contrast-[1.04] saturate-[0.96] sm:object-cover"
//                       alt={item.name}
//                       loading="eager"
//                     />
//                   )}
//                 </SwiperSlide>
//               );
//             })}
//           </Swiper>
//         ) : null}
//       </div>

//       {/* Cinematic layered overlays — readability + atmosphere, product stays visible */}
//       <div className="absolute inset-0 z-10 bg-black/40" />
//       <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0E0D0A]/90 via-[#0E0D0A]/45 to-transparent" />
//       <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0E0D0A]/70 via-transparent to-transparent" />
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute left-[6%] top-[18%] z-10 h-72 w-72 rounded-full bg-[#D4AF6A]/[0.08] blur-3xl sm:h-96 sm:w-96"
//       />

//       <div className="relative z-20">
//         <Container>
//           <div className="flex min-h-[calc(100svh-96px)] items-start py-6 sm:min-h-[calc(100vh-112px)] sm:items-center sm:py-10">
//             <motion.div
//               className="mx-auto flex max-w-4xl flex-col items-center text-center lg:mx-0 lg:max-w-xl lg:items-start lg:text-left"
//               initial={{ opacity: 0, y: 24 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, ease: "easeOut" }}
//             >
//               <motion.span
//                 initial={{ opacity: 0, y: 16 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, delay: 0.1 }}
//                 className="relative -mt-6 inline-flex max-w-full items-center gap-2 rounded-full border border-[#D4AF6A]/30 bg-white/[0.06] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F2E3C8] backdrop-blur-md sm:mt-0 sm:px-5 sm:text-xs sm:tracking-[0.16em]"
//               >
//                 <span className="text-[#D4AF6A]">
//                   <FaOm />
//                 </span>
//                 {t.badge}
//               </motion.span>

//               <motion.h1
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.2 }}
//                 className="mt-16 text-[34px] font-bold leading-[1.08] tracking-tight sm:mt-6 sm:text-6xl lg:text-[64px]"
//               >
//                 <span className="text-[#D4AF6A]">{t.titleLine1}</span>
//                 <span className="block text-[#F8F4EA]">{t.titleLine2}</span>
//               </motion.h1>

//               <motion.p
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.3 }}
//                 className="mx-auto mt-8 max-w-[38rem] text-[14px] leading-6 text-[#E5DFD2]/75 sm:mt-8 sm:text-lg sm:leading-8 lg:mx-0"
//               >
//                 {t.subtitle}
//               </motion.p>

//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.4 }}
//                 className="mt-16 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-5 lg:justify-start"
//               >
//                 <Link
//                   to={ROUTES?.products || "/products"}
//                   className="group flex w-full justify-center sm:w-auto"
//                 >
//                   <Button
//                     // type="primary"
//                     size="small"
//                     className="!flex !h-10 sm:!h-12 !w-[60%] sm:!w-auto !items-center !justify-center !rounded-full border border-[#D4AF6A]/30 bg-white/[0.06] !px-5 sm:!px-8 !text-sm sm:!text-base !font-medium !text-[#F2E3C8] !shadow-[0_10px_30px_rgba(212,175,106,0.18)] transition-all duration-200 hover:!-translate-y-0.5 hover:!bg-[#2A2620]"
//                   >
//                     <span className="flex items-center gap-1.5 sm:gap-2">
//                       {t.ctaPrimary}
//                       <ArrowRightOutlined className="transition-transform duration-200 group-hover:translate-x-1" />
//                     </span>
//                   </Button>
//                 </Link>

//                 {SITE.social?.whatsapp && (
//                   <a
//                     href={SITE.social.whatsapp}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex w-full justify-center sm:w-auto"
//                   >
//                     <Button
//                       size="small"
//                       icon={<WhatsAppOutlined />}
//                       className="!flex !h-10 sm:!h-12 !w-[60%] sm:!w-auto !items-center !justify-center !gap-1.5 !rounded-full !border !border-white/25 !bg-white/[0.04] !px-5 sm:!px-8 !text-sm sm:!text-base !font-medium !text-[#F8F4EA] !shadow-none !backdrop-blur-md transition-all duration-200 hover:!border-emerald-400/50 hover:!text-emerald-300"
//                     >
//                       {t.ctaSecondary}
//                     </Button>
//                   </a>
//                 )}
//               </motion.div>

//               {/* Counters */}
//               <div className="mx-auto mt-16 sm:mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5 lg:mx-0">
//                 {t.counters.map(([num, label], i) => (
//                   <motion.div
//                     key={label}
//                     initial={{ opacity: 0, y: 16 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
//                     className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl sm:p-5"
//                   >
//                     <h2 className="text-2xl font-bold text-[#D4AF6A] sm:text-4xl">
//                       {num}
//                     </h2>
//                     <span
//                       className="mt-1.5 mb-1.5 block h-px w-6 bg-[#D4AF6A]/30"
//                       aria-hidden="true"
//                     />
//                     <p className="text-xs text-[#E5DFD2]/70 sm:text-base">
//                       {label}
//                     </p>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           </div>
//         </Container>
//       </div>
//     </section>
//   );
// }

import { useEffect, useRef, useState } from "react";
import {
  ArrowRightOutlined,
  CaretRightOutlined,
  LeftOutlined,
  PauseOutlined,
  RightOutlined,
  WhatsAppOutlined,
} from "@ant-design/icons";
import { FaOm } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";
import { Link } from "react-router-dom";

import "swiper/css";
import "./hero-slider.css";

import { FILE_BASE_URL } from "../../config/api";
import { SITE } from "../../config/constants";
import { HERO_CONTENT } from "../../config/content";
import { useContent } from "../../context/LanguageContext";
import { ROUTES } from "../../config/routes";

import { useHeroSlides } from "./useHeroSlides";
import { heroMediaSrc, isInternalPath } from "./heroSlides";

const DEFAULT_IMAGE = "/shivling-background.webp";
const DEFAULT_MOBILE_IMAGE = "/golden-hour-shiva-lingam-mobile.png";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function usePlaybackVisibility(viewRef) {
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(
    () =>
      typeof document === "undefined" || document.visibilityState !== "hidden",
  );

  useEffect(() => {
    const handleVisibility = () =>
      setPageVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    const node = viewRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [viewRef]);

  return inView && pageVisible;
}

function StaticHeroImage({ image, mobileImage, alt = "" }) {
  const [failed, setFailed] = useState(false);
  const [mobileFailed, setMobileFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
    setMobileFailed(false);
  }, [image, mobileImage]);
  if (failed) {
    return (
      <div
        className="nna-hero__fallback"
        aria-label={alt || "Image unavailable"}
      >
        <FaOm aria-hidden="true" />
      </div>
    );
  }
  return (
    <picture className="nna-hero__static-picture">
      {mobileImage && !mobileFailed && (
        <source media="(max-width: 639px)" srcSet={mobileImage} />
      )}
      <img
        src={image}
        alt={alt}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        onError={() => {
          if (
            mobileImage &&
            !mobileFailed &&
            window.matchMedia("(max-width: 639px)").matches
          ) {
            setMobileFailed(true);
          } else {
            setFailed(true);
          }
        }}
      />
    </picture>
  );
}

function SlideVisual({ slide, active, playing, first, fallbackImage }) {
  const src = heroMediaSrc(FILE_BASE_URL, slide.mediaUrl);
  const poster = heroMediaSrc(FILE_BASE_URL, slide.posterUrl);
  const videoRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !active) return;

    if (playing && !failed) {
      // Muted, inline autoplay is the most compatible option on mobile.
      video.muted = true;
      video.play().catch(() => {
        // Some browsers still block autoplay; poster/first frame stays visible.
      });
    } else {
      video.pause();
    }

    return () => video.pause();
  }, [active, playing, src, failed]);

  const alt = slide.altText || slide.productName || slide.title || "";

  if (failed || !src) {
    return (
      <div className="nna-hero__slide-media">
        <StaticHeroImage image={fallbackImage} />
        <span className="nna-hero__media-error">Media unavailable</span>
      </div>
    );
  }

  if (slide.mediaType === "video") {
    // Do not mount (and download/play) every inactive video.
    return (
      <div className="nna-hero__slide-media">
        {active ? (
          <video
            key={src}
            ref={videoRef}
            src={src}
            poster={poster || fallbackImage}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={alt || "Product video"}
            onError={() => setFailed(true)}
          />
        ) : (
          <img
            src={poster || fallbackImage}
            alt=""
            loading="lazy"
            aria-hidden="true"
          />
        )}
      </div>
    );
  }

  return (
    <div className="nna-hero__slide-media">
      <img
        src={src}
        alt={alt}
        loading={first || active ? "eager" : "lazy"}
        fetchPriority={first ? "high" : "auto"}
        decoding="async"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function SlideDetails({ slide }) {
  if (!slide) return null;
  const title = slide.title || slide.productName;
  const hasSecondaryName =
    slide.title && slide.productName && slide.title !== slide.productName;
  const showLink = Boolean(
    slide.buttonText && isInternalPath(slide.buttonLink),
  );
  if (!title && !slide.size && !slide.description && !showLink) return null;

  return (
    <div className="nna-hero__caption">
      <div className="nna-hero__caption-text">
        {(title || slide.size) && (
          <div className="nna-hero__caption-heading">
            {title && <h2>{title}</h2>}
          </div>
        )}
        {hasSecondaryName && (
          <p className="nna-hero__product-name">{slide.productName}</p>
        )}
        {slide.description && (
          <p className="nna-hero__description">{slide.description}</p>
        )}
      </div>
      <div className="nna-hero__caption-actions">
      {slide.size && <span className="nna-hero__size">{slide.size}</span>}
      {showLink && (
        <Link to={slide.buttonLink} className="nna-hero__slide-link">
          {slide.buttonText}
          <ArrowRightOutlined aria-hidden="true" className="mb-1" />
        </Link>
      )}
      </div>
    </div>
  );
}

function HeroShowcase({ slides, staticImage, mobileImage }) {
  const viewRef = useRef(null);
  const [swiper, setSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const [autoplayEnabled, setAutoplayEnabled] = useState(
    () => !prefersReducedMotion(),
  );
  const visible = usePlaybackVisibility(viewRef);
  const playing = autoplayEnabled && visible;
  const hasMultiple = slides.length > 1;
  const active = slides[activeIndex] || slides[0];
  const showPlayback = hasMultiple || active?.mediaType === "video";

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event) => {
      setReducedMotion(event.matches);
      if (event.matches) setAutoplayEnabled(false);
    };
    query.addEventListener?.("change", handleChange);
    return () => query.removeEventListener?.("change", handleChange);
  }, []);

  useEffect(() => {
    if (!swiper || swiper.destroyed || !swiper.autoplay || !hasMultiple) return;
    if (playing) swiper.autoplay.start();
    else swiper.autoplay.stop();
  }, [swiper, playing, hasMultiple]);

  const changeSlide = (direction) => {
    if (!swiper || swiper.destroyed) return;
    if (direction === "previous") swiper.slidePrev();
    else swiper.slideNext();
  };

  function jumpTo(index) {
    if (!swiper || swiper.destroyed) return;
    if (hasMultiple) swiper.slideToLoop(index);
    else swiper.slideTo(index);
  }

  return (
    <div
      ref={viewRef}
      className="nna-hero__showcase"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured homepage media"
    >
      <div className="nna-hero__frame">
        <div className="nna-hero__visual">
          {slides.length ? (
            <Swiper
              key={slides.map((slide) => slide.id).join("-")}
              modules={[Autoplay, A11y]}
              onSwiper={(instance) => {
                setSwiper(instance);
                setActiveIndex(instance.realIndex || 0);
              }}
              onRealIndexChange={(instance) =>
                setActiveIndex(instance.realIndex)
              }
              slidesPerView={1}
              loop={hasMultiple}
              speed={reducedMotion ? 0 : 650}
              allowTouchMove={hasMultiple}
              autoplay={
                hasMultiple
                  ? {
                      enabled: playing,
                      delay: 5000,
                      disableOnInteraction: false,
                      waitForTransition: true,
                    }
                  : false
              }
              a11y={{
                enabled: true,
                containerMessage: "Featured media",
                itemRoleDescriptionMessage: "slide",
                slideLabelMessage: "{{index}} of {{slidesLength}}",
              }}
              className="nna-hero__swiper"
            >
              {slides.map((slide, index) => (
                <SwiperSlide
                  key={slide.id}
                  data-swiper-autoplay={slide.durationMs}
                >
                  {({ isActive }) => (
                    <SlideVisual
                      slide={slide}
                      active={isActive}
                      playing={playing}
                      first={index === 0}
                      fallbackImage={staticImage}
                    />
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <StaticHeroImage image={staticImage} mobileImage={mobileImage} />
          )}
            {showPlayback && hasMultiple && (
            <div className="nna-hero__controls">
              <div
                className="nna-hero__dots"
                aria-label="Choose a slide"
              >
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    className={`nna-hero__dot${
                      index === activeIndex ? " is-active" : ""
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={
                      index === activeIndex ? "true" : undefined
                    }
                    onClick={() => jumpTo(index)}
                  />
                ))}
              </div>
            </div>
          )}
         </div>
          <SlideDetails slide={active} />
      </div>
    </div>
  );
}

export default function Hero({
  staticImage = DEFAULT_IMAGE,
  mobileImage = DEFAULT_MOBILE_IMAGE,
}) {
  const { slides } = useHeroSlides();
  const t = useContent(HERO_CONTENT);
  const counters = Array.isArray(t?.counters) ? t.counters : [];

  return (
    <section className="nna-hero" aria-label="Namdev Narmadeshwar Shivling Art">
      <div className="nna-hero__inner">
        <div className="nna-hero__intro">
          {t.badge && (
            <div className="nna-hero__badge">
              <FaOm aria-hidden="true" />
              <span>{t.badge}</span>
            </div>
          )}
          <h1 className="nna-hero__heading">
            <span>{t.titleLine1}</span>
            <span>{t.titleLine2}</span>
          </h1>
          {t.subtitle && <p className="nna-hero__subtitle">{t.subtitle}</p>}
        </div>

        <HeroShowcase
          slides={slides}
          staticImage={staticImage}
          mobileImage={mobileImage}
        />

        <div className="nna-hero__actions">
          <Link
            to={ROUTES?.products || "/products"}
            className="nna-hero__primary"
          >
            {t.ctaPrimary}
            <ArrowRightOutlined aria-hidden="true" />
          </Link>
          {SITE.social?.whatsapp && (
            <a
              href={SITE.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="nna-hero__secondary"
            >
              <WhatsAppOutlined aria-hidden="true" />
              {t.ctaSecondary}
            </a>
          )}
        </div>

        {counters.length > 0 && (
          <dl className="nna-hero__stats">
            {counters.map(([num, label], index) => (
              <div className="nna-hero__stat" key={`${label}-${index}`}>
                <dt>{label}</dt>
                <dd>{num}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
