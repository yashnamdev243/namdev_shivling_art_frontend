// import { Typography, Card, Row, Col, Button, Skeleton } from "antd";
// import {
//   SafetyCertificateOutlined,
//   HeartOutlined,
//   TrophyOutlined,
//   BankOutlined,
//   EnvironmentOutlined,
//   CarOutlined,
// } from "@ant-design/icons";
// import { motion, AnimatePresence } from "framer-motion";
// import { Link } from "react-router-dom";
// import { useMemo, useState } from "react";

// import Seo from "../../components/common/Seo";
// import { useRandomProducts } from "../../hooks/useProducts";
// import { extractList, getFileUrl, PLACEHOLDER_IMAGE } from "../../utils/fileUrl";
// import { SITE, HERITAGE_STORY } from "../../config/constants";
// import { ABOUT_PAGE_CONTENT, SEO_CONTENT } from "../../config/content";
// import { useContent, useLanguage } from "../../context/LanguageContext";

// const { Title, Paragraph } = Typography;

// // Icons are fixed visuals — only the text next to them is bilingual. Order
// // here must match the order of `whyFeatures` / `missionCards` in
// // ABOUT_PAGE_CONTENT.
// const WHY_ICONS = [
//   BankOutlined,
//   EnvironmentOutlined,
//   SafetyCertificateOutlined,
//   HeartOutlined,
//   CarOutlined,
//   TrophyOutlined,
// ];
// const MISSION_ICONS = [
//   BankOutlined,
//   EnvironmentOutlined,
//   SafetyCertificateOutlined,
// ];

// export default function About() {
//   const { data, isLoading } = useRandomProducts(24);
//   const [imageFailed, setImageFailed] = useState(false);

//   // Single source of truth for language — the heritage story block below
//   // now follows whatever the person picked in the site-wide switcher,
//   // instead of the page having its own separate EN/HI toggle.
//   const { language } = useLanguage();
//   const t = useContent(ABOUT_PAGE_CONTENT);
//   const seo = useContent(SEO_CONTENT.about);
//   const story = HERITAGE_STORY[language];

//   const products = useMemo(() => extractList(data, ["products"]), [data]);

//   const images = useMemo(() => {
//     const urls = new Set();

//     products.forEach((product) => {
//       if (product?.image) {
//         urls.add(getFileUrl(product.image));
//       }

//       if (product?.gallery) {
//         try {
//           const gallery = Array.isArray(product.gallery)
//             ? product.gallery
//             : JSON.parse(product.gallery);

//           gallery.forEach((img) => {
//             if (img) urls.add(getFileUrl(img));
//           });
//         } catch {
//           // Skip malformed gallery JSON safely.
//         }
//       }
//     });

//     return [...urls];
//   }, [products]);

//   const randomImage = useMemo(() => {
//     if (images.length === 0) return PLACEHOLDER_IMAGE;
//     return images[Math.floor(Math.random() * images.length)];
//   }, [images]);

//   const heroImageSrc = imageFailed ? PLACEHOLDER_IMAGE : randomImage;

//   return (
//     <>
//       <Seo
//         title={seo.title}
//         description={seo.description}
//         keywords={seo.keywords}
//         path="/about"
//       />

//       {/* Structured data stays in English for machine-readability — Google
//           uses this for rich results regardless of the visible page
//           language, so it doesn't need to switch with the UI. */}
//       <script type="application/ld+json">
//         {JSON.stringify({
//           "@context": "https://schema.org",
//           "@type": "Organization",
//           name: SITE.name,
//           alternateName: "नामदेव नर्मदेश्वर शिवलिंग आर्ट",
//           url: SITE.url,
//           logo: `${SITE.url}/NamdevLogo.webp`,
//           description: SITE.description,
//           founder: { "@type": "Person", name: SITE.founder },
//           telephone: SITE.phone,
//           email: SITE.email,
//           address: {
//             "@type": "PostalAddress",
//             streetAddress: `Post ${SITE.village}, Tehsil ${SITE.tehsil}`,
//             addressLocality: SITE.district,
//             addressRegion: SITE.state,
//             postalCode: SITE.pincode,
//             addressCountry: "IN",
//           },
//         })}
//       </script>

//       <section className="relative overflow-hidden bg-gradient-to-b from-[#FBF7EF] via-white to-white px-4 py-8 sm:px-6 sm:py-10 lg:px-10 mt-3 sm:mt-0">
//         {/* Background Glow */}
//         <div className="pointer-events-none absolute left-0 top-0 h-52 w-52 rounded-full bg-[#D4AF6A]/[0.08] blur-[90px] sm:h-72 sm:w-72 sm:blur-[120px]" />
//         <div className="pointer-events-none absolute bottom-0 right-0 h-52 w-52 rounded-full bg-[#C9A227]/[0.07] blur-[90px] sm:h-72 sm:w-72 sm:blur-[120px]" />

//         <div className="container mx-auto max-w-7xl px-0 py-10 sm:px-5 sm:py-20">
//           {/* Hero */}
//           <motion.div
//             initial={{ opacity: 0, y: 24 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="mx-auto text-center"
//           >
//             <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.05] px-4 py-2.5 sm:px-6 sm:py-3">
//               <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A8823C]" />
//               <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A8823C] sm:text-sm sm:tracking-[0.25em]">
//                 {t.heroBadge}
//               </span>
//             </div>

//             <Title
//               level={1}
//               className="mt-6 !mb-5 !text-3xl !font-extrabold leading-tight sm:mt-8 sm:!mb-6 sm:!text-4xl md:!text-5xl lg:!text-6xl xl:!text-7xl"
//             >
//               <span className="text-[#A8823C]">{t.heroTitleLine1}</span>
//               <br />
//               <span className="text-[#1C1A17]">{t.heroTitleLine2}</span>
//             </Title>

//             <h2 className="mx-auto max-w-4xl text-lg font-medium leading-8 text-[#4A453D] sm:text-xl sm:leading-9 md:text-2xl">
//               {t.heroSubheading}
//             </h2>

//             <Paragraph className="mx-auto mt-6 max-w-5xl text-base leading-7 text-[#6B6459] sm:mt-8 sm:text-lg sm:leading-10">
//               {t.heroParagraph1}
//             </Paragraph>

//             <Paragraph className="mx-auto mt-5 max-w-5xl text-base leading-7 text-[#6B6459] sm:mt-6 sm:text-lg sm:leading-10">
//               {t.heroParagraph2}
//             </Paragraph>

//             <Paragraph className="mx-auto mt-5 max-w-5xl text-base leading-7 text-[#6B6459] sm:mt-6 sm:text-lg sm:leading-10">
//               {t.heroParagraph3}
//             </Paragraph>

//             <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:mt-14 sm:gap-4">
//               {t.trustBadges.map((item) => (
//                 <div
//                   key={item}
//                   className="flex items-center gap-1.5 rounded-full border border-emerald-700/15 bg-emerald-50/60 px-4 py-2 text-xs font-semibold text-emerald-700 transition hover:-translate-y-0.5 sm:px-6 sm:py-3 sm:text-sm"
//                 >
//                   <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
//                   {item}
//                 </div>
//               ))}
//             </div>
//           </motion.div>

//           {/* Heritage Story — driven entirely by the global language
//               switcher now (no separate per-section toggle). */}
//           <section className="mt-16 sm:mt-24">
//             <div className="mx-auto">
//               <AnimatePresence mode="wait">
//                 <motion.div
//                   key={language}
//                   initial={{ opacity: 0, y: 14 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -14 }}
//                   transition={{ duration: 0.35 }}
//                   className="rounded-[4px] border border-[#1C1A17]/[0.06] bg-white/70 p-6 shadow-[0_20px_60px_rgba(28,26,23,0.08)] backdrop-blur-xl sm:rounded-[8px] sm:p-10"
//                 >
//                   <Title level={2} className="!mb-2 !text-2xl sm:!text-3xl">
//                     {story.heading}
//                   </Title>
//                   <p className="text-sm font-medium uppercase tracking-wide text-[#A8823C] sm:text-base">
//                     {story.subheading}
//                   </p>

//                   <div className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
//                     {story.paragraphs.map((para, i) => (
//                       <p
//                         key={i}
//                         className="text-sm leading-7 text-[#4A453D] sm:text-base sm:leading-8"
//                       >
//                         {para}
//                       </p>
//                     ))}
//                   </div>

//                   <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2">
//                     {/* Contact */}
//                     <div className="group rounded-2xl border border-[#1C1A17]/[0.06] bg-white/70 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF6A]/30 sm:p-6">
//                       <div className="flex items-start gap-4">
//                         <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/25 bg-[#A8823C]/[0.06] text-[#A8823C]">
//                           <svg
//                             className="h-5 w-5"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="1.8"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.11 5.18 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L9 10.73a16 16 0 0 0 4.27 4.27l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z"
//                             />
//                           </svg>
//                         </div>

//                         <div className="min-w-0">
//                           <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A8823C]">
//                             {language === "hi" ? "संपर्क" : "Contact"}
//                           </p>

//                           <p className="mt-1 text-base font-semibold text-[#1C1A17] sm:text-lg">
//                             {SITE.founder}
//                           </p>

//                           <p className="text-sm text-[#6B6459]">
//                             {SITE.founderHindi}
//                           </p>

//                           <a
//                             href={`tel:${SITE.phone}`}
//                             className="mt-3 inline-flex items-center text-sm font-medium text-[#4A453D] transition-colors hover:text-[#A8823C]"
//                           >
//                             {SITE.phone}
//                             <span className="ml-1.5 transition-transform group-hover:translate-x-0.5">
//                               →
//                             </span>
//                           </a>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Address */}
//                     <div className="group rounded-2xl border border-[#1C1A17]/[0.06] bg-white/70 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF6A]/30 sm:p-6">
//                       <div className="flex items-start gap-4">
//                         <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/25 bg-[#A8823C]/[0.06] text-[#A8823C]">
//                           <svg
//                             className="h-5 w-5"
//                             viewBox="0 0 24 24"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="1.8"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"
//                             />
//                             <circle cx="12" cy="10" r="2.5" />
//                           </svg>
//                         </div>

//                         <div className="min-w-0">
//                           <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A8823C]">
//                             {language === "hi" ? "पता" : "Address"}
//                           </p>

//                           <p className="mt-2 text-sm leading-6 text-[#4A453D] sm:text-base">
//                             {language === "hi"
//                               ? `पोस्ट ${SITE.village}, तहसील ${SITE.tehsil}, जिला ${SITE.district}, ${SITE.state} — ${SITE.pincode}`
//                               : `Post ${SITE.village}, Tehsil ${SITE.tehsil}, District ${SITE.district}, ${SITE.state} — ${SITE.pincode}`}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               </AnimatePresence>
//             </div>
//           </section>

//           {/* Story */}
//           <div className="mt-14 grid items-center gap-10 sm:mt-20 lg:mt-32 lg:grid-cols-2 lg:gap-20">
//             <motion.div
//               initial={{ opacity: 0, x: -32 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               className="relative"
//             >
//               <div className="relative overflow-hidden rounded-[24px] border border-[#1C1A17]/[0.06] bg-white p-2 shadow-[0_30px_80px_rgba(28,26,23,0.14)] sm:rounded-[34px] sm:p-3">
//                 {isLoading ? (
//                   <Skeleton.Image
//                     active
//                     className="!h-[280px] !w-full sm:!h-[450px] lg:!h-[650px]"
//                   />
//                 ) : (
//                   <motion.img
//                     whileHover={{ scale: 1.04 }}
//                     transition={{ duration: 0.6 }}
//                     src={heroImageSrc}
//                     loading="lazy"
//                     onError={() => setImageFailed(true)}
//                     alt={`Original Narmadeshwar Shivling handcrafted from sacred Narmada River stones by ${SITE.name}, ${SITE.village}, ${SITE.tehsil}, ${SITE.district}, ${SITE.state}`}
//                     className="h-[280px] w-full rounded-[18px] object-cover sm:h-[450px] sm:rounded-[26px] lg:h-[650px]"
//                   />
//                 )}
//               </div>

//               <div className="absolute left-3 top-3 rounded-2xl border border-white/50 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:left-6 sm:top-6 sm:px-6 sm:py-4">
//                 <h3 className="text-2xl font-bold text-[#A8823C] sm:text-3xl">
//                   4
//                 </h3>
//                 <p className="mt-1 text-xs font-medium text-[#6B6459] sm:text-sm">
//                   {language === "hi" ? "पीढ़ियां" : "Generations"}
//                 </p>
//               </div>

//               <div className="mt-8 rounded-3xl border border-[#1C1A17]/[0.06] bg-[#FBF7EF] p-5 shadow-sm sm:mt-10 sm:p-6">
//                 <span className="inline-flex rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.06] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#A8823C]">
//                   {t.heritageHighlightBadge}
//                 </span>

//                 <h3 className="mt-4 text-xl font-bold leading-snug text-[#1C1A17] sm:text-2xl">
//                   {t.heritageHighlightTitleLine1}
//                   <span className="block text-[#A8823C]">
//                     {t.heritageHighlightTitleLine2}
//                   </span>
//                 </h3>

//                 <p className="mt-4 text-sm leading-7 text-[#6B6459] sm:text-base sm:leading-8">
//                   {t.heritageHighlightDescription}
//                 </p>

//                 <div className="mt-6 flex flex-wrap gap-2.5 sm:gap-3">
//                   {t.heritageHighlightBadges.map((item) => (
//                     <span
//                       key={item}
//                       className="flex items-center gap-1.5 rounded-full border border-emerald-700/15 bg-emerald-50/60 px-3.5 py-1.5 text-xs font-medium text-emerald-700 sm:px-4 sm:py-2 sm:text-sm"
//                     >
//                       <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
//                       {item}
//                     </span>
//                   ))}
//                 </div>

//                 <div className="mt-8 flex flex-wrap items-center gap-4">
//                   <Link to="/products" className="group w-full sm:w-auto">
//                     <Button
//                       size="large"
//                       //type="primary"
//                       className="!flex !h-13 !w-full !items-center !justify-center !rounded-full !border-none !bg-[#1C1A17] !px-6 !text-sm !font-medium !text-[#F2E3C8] !shadow-none transition-all duration-200 hover:!-translate-y-0.5 hover:!bg-[#2A2620] sm:!h-14 sm:!w-auto sm:!text-base"
//                     >
//                       <span className="flex items-center gap-2">
//                         {t.heritageHighlightCta}
//                         <span className="text-[#D4AF6A] transition-transform duration-300 group-hover:translate-x-1">
//                           →
//                         </span>
//                       </span>
//                     </Button>
//                   </Link>

//                   <p className="text-xs text-[#8A8377] sm:text-sm">
//                     {t.heritageHighlightNote}
//                   </p>
//                 </div>
//               </div>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, x: 32 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//             >
//               <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#A8823C] sm:px-5 sm:tracking-[0.35em]">
//                 {t.storyBadge}
//               </span>

//               <Title
//                 level={2}
//                 className="mt-5 !mb-6 !text-2xl sm:mt-6 sm:!mb-8 sm:!text-3xl md:!text-4xl lg:!text-5xl"
//               >
//                 {t.storyTitleLine1}
//                 <span className="block text-[#A8823C]">
//                   {t.storyTitleLine2}
//                 </span>
//               </Title>

//               <Paragraph className="text-base leading-7 text-[#6B6459] sm:text-lg sm:leading-10">
//                 {t.storyParagraph1}
//               </Paragraph>

//               <Paragraph className="mt-5 text-base leading-7 text-[#6B6459] sm:mt-6 sm:text-lg sm:leading-10">
//                 {t.storyParagraph2}
//               </Paragraph>

//               <Paragraph className="mt-5 text-base leading-7 text-[#6B6459] sm:mt-6 sm:text-lg sm:leading-10">
//                 {t.storyParagraph3}
//               </Paragraph>
//             </motion.div>
//           </div>

//           {/* Mission Section */}
//           <section className="relative mt-20 overflow-hidden sm:mt-32">
//             <div className="absolute inset-0 -z-10 rounded-[40px] bg-[#F7F2E7]" />

//             <div className="mx-auto max-w-3xl text-center">
//               <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#A8823C] sm:px-5 sm:tracking-[0.35em]">
//                 {t.missionBadge}
//               </span>

//               <Title
//                 level={2}
//                 className="!mt-5 !mb-4 !text-3xl sm:!mt-6 sm:!text-4xl md:!text-5xl"
//               >
//                 {t.missionTitleLine1}
//                 <span className="block text-[#A8823C]">
//                   {t.missionTitleLine2}
//                 </span>
//               </Title>

//               <Paragraph className="text-base leading-8 text-[#6B6459] sm:text-lg sm:leading-9">
//                 {t.missionDescription}
//               </Paragraph>
//             </div>

//             <Row gutter={[24, 24]} className="mb-10 mt-10 sm:mt-16 px-4 sm:px-0">
//               {t.missionCards.map((item, i) => {
//                 const Icon = MISSION_ICONS[i];

//                 return (
//                   <Col xs={24} md={8} key={item.title}>
//                     <motion.div
//                       whileHover={{ y: -8 }}
//                       transition={{ duration: 0.3 }}
//                       className="h-full"
//                     >
//                       <Card className="group relative h-full overflow-hidden rounded-[24px] border border-[#1C1A17]/[0.06] bg-white p-5 shadow-[0_4px_20px_rgba(28,26,23,0.04)] transition-all duration-300 hover:border-[#D4AF6A]/40 hover:shadow-[0_20px_50px_rgba(28,26,23,0.1)] sm:rounded-[28px] sm:p-7">
//                         <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF6A]/25 bg-[#A8823C]/[0.08] text-2xl text-[#A8823C] transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16 sm:text-3xl">
//                           <Icon aria-hidden="true" />
//                         </div>

//                         <span className="relative z-10 mt-5 inline-flex rounded-full bg-[#1C1A17]/[0.04] px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#A8823C] sm:mt-6 sm:tracking-[0.25em]">
//                           {t.missionCardBadge}
//                         </span>

//                         <Title
//                           level={3}
//                           className="relative z-10 !mb-3 !mt-4 !text-xl !font-bold !text-[#1C1A17] sm:!mb-4 sm:!mt-5 sm:!text-2xl"
//                         >
//                           {item.title}
//                         </Title>

//                         <div className="relative z-10 mb-4 h-px w-12 bg-[#D4AF6A]/40 transition-all duration-300 group-hover:w-20 sm:mb-5" />

//                         <Paragraph className="relative z-10 text-sm leading-7 text-[#6B6459] sm:text-base sm:leading-8">
//                           {item.desc}
//                         </Paragraph>

//                         <div className="relative z-10 mt-6 flex items-center gap-2 text-sm font-medium text-[#A8823C] sm:mt-8">
//                           <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A8823C]" />
//                           {t.missionCardFooter}
//                         </div>
//                       </Card>
//                     </motion.div>
//                   </Col>
//                 );
//               })}
//             </Row>
//           </section>

//           {/* Why Choose Us */}
//           <section className="mt-20 sm:mt-32">
//             <div className="mx-auto max-w-3xl text-center">
//               <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#A8823C] sm:px-5 sm:tracking-[0.35em]">
//                 {t.whyBadge}
//               </span>

//               <Title
//                 level={2}
//                 className="!mt-5 !mb-4 !text-3xl sm:!mt-6 sm:!mb-5 sm:!text-4xl md:!text-5xl"
//               >
//                 {t.whyTitleLine1}
//                 <span className="block text-[#A8823C]">
//                   {t.whyTitleLine2}
//                 </span>
//               </Title>

//               <Paragraph className="text-base leading-8 text-[#6B6459] sm:text-lg sm:leading-9">
//                 {t.whyDescription}
//               </Paragraph>
//             </div>

//             <Row gutter={[24, 24]} className="mt-10 sm:mt-16">
//               {t.whyFeatures.map((item, i) => {
//                 const Icon = WHY_ICONS[i];

//                 return (
//                   <Col xs={24} sm={12} lg={8} key={item.title}>
//                     <motion.div
//                       whileHover={{ y: -6 }}
//                       transition={{ duration: 0.3 }}
//                       className="h-full"
//                     >
//                       <Card className="group relative h-full overflow-hidden rounded-[22px] border border-[#1C1A17]/[0.06] bg-white p-0 shadow-[0_4px_20px_rgba(28,26,23,0.04)] transition-all duration-300 hover:shadow-[0_20px_50px_rgba(28,26,23,0.1)] sm:rounded-[28px]">
//                         <div className="absolute left-0 top-0 h-full w-1 rounded-l-[22px] bg-[#D4AF6A]/50 sm:rounded-l-[28px]" />

//                         <div className="relative p-6 sm:p-8">
//                           <div className="flex items-center justify-between">
//                             <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF6A]/25 bg-[#A8823C]/[0.08] text-xl text-[#A8823C] transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14 sm:text-2xl">
//                               <Icon aria-hidden="true" />
//                             </div>
//                             <div className="text-2xl text-[#1C1A17]/15 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#D4AF6A] sm:text-3xl">
//                               →
//                             </div>
//                           </div>

//                           <Title
//                             level={4}
//                             className="!mb-3 !mt-6 !text-xl !font-bold !text-[#1C1A17] sm:!mt-8 sm:!text-2xl"
//                           >
//                             {item.title}
//                           </Title>

//                           <div className="mb-4 h-px w-10 bg-[#D4AF6A]/40 transition-all duration-300 group-hover:w-20 sm:mb-5" />

//                           <Paragraph className="text-sm leading-7 text-[#6B6459] sm:text-base sm:leading-8">
//                             {item.desc}
//                           </Paragraph>

//                           <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#A8823C] sm:mt-8">
//                             <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A8823C]" />
//                             {t.whyFeatureFooter}
//                           </div>
//                         </div>
//                       </Card>
//                     </motion.div>
//                   </Col>
//                 );
//               })}
//             </Row>
//           </section>

//           {/* Statistics — the one deliberate dark section for contrast */}
//           <section className="relative mt-20 overflow-hidden rounded-[4px] bg-[#15130F] px-5 py-10 text-white sm:mt-32 sm:rounded-[8px] sm:px-12 sm:py-14 md:px-12">
//             <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#D4AF6A]/[0.08] blur-[120px]" />
//             <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#D4AF6A]/[0.06] blur-[120px]" />

//             <div className="relative z-10">
//               <div className="mx-auto max-w-3xl text-center">
//                 <span className="inline-flex rounded-full border border-[#D4AF6A]/25 bg-white/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D4AF6A] backdrop-blur sm:px-5 sm:tracking-[0.35em]">
//                   {t.statsBadge}
//                 </span>

//                 <Title
//                   level={2}
//                   className="!mt-5 !mb-4 !text-3xl !font-bold !text-white sm:!mt-6 sm:!text-4xl md:!text-5xl"
//                 >
//                   {t.statsTitleLine1}
//                   <span className="block text-[#D4AF6A]">
//                     {t.statsTitleLine2}
//                   </span>
//                 </Title>

//                 <Paragraph className="mx-auto max-w-3xl text-base leading-7 text-[#C9C2B4] sm:text-lg sm:leading-8">
//                   {t.statsDescription}
//                 </Paragraph>
//               </div>

//               <Row gutter={[20, 20]} className="mt-10 sm:mt-14">
//                 {t.stats.map((item) => (
//                   <Col xs={12} md={6} key={item.title}>
//                     <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/[0.06] sm:rounded-3xl sm:p-6">
//                       <h2 className="text-2xl font-extrabold text-[#D4AF6A] sm:text-3xl md:text-4xl">
//                         {item.number}
//                       </h2>
//                       <h3 className="mt-2 text-sm font-semibold text-[#F8F4EA] sm:mt-3 sm:text-lg">
//                         {item.title}
//                       </h3>
//                       <p className="mt-1.5 text-xs leading-5 text-[#8A8377] sm:mt-2 sm:text-sm sm:leading-6">
//                         {item.desc}
//                       </p>
//                     </div>
//                   </Col>
//                 ))}
//               </Row>
//             </div>
//           </section>

//           {/* CTA */}
//           <section className="relative mt-20 overflow-hidden rounded-[4px] border border-[#1C1A17]/[0.06] bg-[#FBF7EF] px-5 py-12 sm:mt-32 sm:rounded-[8px] sm:px-16 sm:py-16 md:px-16">
//             <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#D4AF6A]/[0.06] blur-[130px]" />

//             <div className="relative z-10 mx-auto max-w-5xl text-center">
//               <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#A8823C] sm:px-5 sm:tracking-[0.35em]">
//                 {t.ctaBadge}
//               </span>

//               <Title
//                 level={2}
//                 className="!mt-5 !mb-5 !text-3xl !leading-tight sm:!mt-6 sm:!mb-6 sm:!text-4xl md:!text-6xl"
//               >
//                 {t.ctaTitleLine1}
//                 <span className="block text-[#A8823C]">
//                   {t.ctaTitleLine2}
//                 </span>
//               </Title>

//               <Paragraph className="mx-auto max-w-4xl text-base leading-8 text-[#6B6459] sm:text-lg sm:leading-9">
//                 {t.ctaDescription}
//               </Paragraph>

//               <div className="mt-6 flex flex-wrap justify-center gap-2.5 sm:gap-4">
//                 {t.ctaTrustTags.map((item) => (
//                   <span
//                     key={item}
//                     className="flex items-center gap-1.5 rounded-full border border-emerald-700/15 bg-emerald-50/60 px-4 py-2 text-xs font-medium text-emerald-700 sm:px-5 sm:py-3 sm:text-sm"
//                   >
//                     <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
//                     {item}
//                   </span>
//                 ))}
//               </div>

//               <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:mt-12 sm:flex-row">
//                 <Link to="/products" className="w-full sm:w-auto">
//                   <Button
//                    // type="primary"
//                     size="large"
//                     className="!flex !h-13 !w-full !items-center !justify-center !rounded-full !border-none !bg-[#1C1A17] !px-4 !text-sm !font-medium !text-[#F2E3C8] !shadow-none transition-all duration-200 hover:!-translate-y-0.5 hover:!bg-[#2A2620] sm:!h-14 sm:!w-auto sm:!text-base"
//                   >
//                     {t.ctaPrimary}
//                   </Button>
//                 </Link>

//                 <Link to="/contact" className="w-full sm:w-auto">
//                   <Button
//                     size="large"
//                     className="!flex !h-13 !w-full !items-center !justify-center !rounded-full !border !border-[#1C1A17]/15 !bg-white !px-4 !text-sm !font-medium !text-[#1C1A17] !shadow-none transition-all duration-200 hover:!border-[#A8823C]/50 hover:!text-[#A8823C] sm:!h-14 sm:!w-auto sm:!text-base"
//                   >
//                     {t.ctaSecondary}
//                   </Button>
//                 </Link>
//               </div>

//               <p className="mt-6 text-xs leading-6 text-[#8A8377] sm:mt-8 sm:text-sm sm:leading-7">
//                 {t.ctaFootnote}
//               </p>
//             </div>
//           </section>
//         </div>
//       </section>
//     </>
//   );
// }



import { Skeleton } from "antd";
import {
  SafetyCertificateOutlined,
  HeartOutlined,
  TrophyOutlined,
  BankOutlined,
  EnvironmentOutlined,
  CarOutlined,
} from "@ant-design/icons";

import {
  FiArrowUpRight,
  FiPhone,
  FiMapPin,
  FiCheckCircle,
} from "react-icons/fi";

import { FaOm } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useMemo, useState, useEffect } from "react";

import Seo from "../../components/common/Seo";
import { useRandomProducts } from "../../hooks/useProducts";
import {
  extractList,
  getFileUrl,
  PLACEHOLDER_IMAGE,
} from "../../utils/fileUrl";

import { SITE, HERITAGE_STORY } from "../../config/constants";
import { ABOUT_PAGE_CONTENT, SEO_CONTENT } from "../../config/content";
import {
  useContent,
  useLanguage,
} from "../../context/LanguageContext";

/* ================= ICONS ================= */

const WHY_ICONS = [
  BankOutlined,
  EnvironmentOutlined,
  SafetyCertificateOutlined,
  HeartOutlined,
  CarOutlined,
  TrophyOutlined,
];

const MISSION_ICONS = [
  BankOutlined,
  EnvironmentOutlined,
  SafetyCertificateOutlined,
];

/* ================= ANIMATIONS ================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

/* ================= REUSABLE BADGE ================= */

function SectionBadge({ children, dark = false }) {
  return (
    <span
      className={`inline-flex max-w-full items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-xs ${
        dark
          ? "border-[#D4AF6A]/25 bg-[#D4AF6A]/10 text-[#D4AF6A]"
          : "border-[#D4AF6A]/30 bg-[#D4AF6A]/10 text-[#A8823C]"
      }`}
    >
      <FaOm className="shrink-0 text-sm" aria-hidden="true" />
      {children}
    </span>
  );
}

/* ================= SECTION HEADING ================= */

function SectionHeading({
  badge,
  title1,
  title2,
  description,
  dark = false,
  centered = true,
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={fadeUp}
      className={`max-w-3xl ${
        centered ? "mx-auto text-center" : ""
      }`}
    >
      {badge && (
        <SectionBadge dark={dark}>
          {badge}
        </SectionBadge>
      )}

      <h2
        className={`mt-4 break-words text-2xl font-bold leading-tight tracking-tight sm:mt-5 sm:text-4xl lg:text-5xl ${
          dark ? "text-[#F8F4EA]" : "text-[#1C1A17]"
        }`}
      >
        {title1}

        {title2 && (
          <span
            className={`mt-1 block ${
              dark ? "text-[#D4AF6A]" : "text-[#A8823C]"
            }`}
          >
            {title2}
          </span>
        )}
      </h2>

      <div
        aria-hidden="true"
        className={`mt-5 flex items-center gap-2 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-10 bg-[#D4AF6A]/50" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF6A]" />
        <span className="h-px w-10 bg-[#D4AF6A]/50" />
      </div>

      {description && (
        <p
          className={`mt-5 text-sm leading-7 sm:text-base sm:leading-8 ${
            dark ? "text-[#B8B0A1]" : "text-[#6B6459]"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}

/* ================= TRUST TAGS ================= */

function TrustTags({ items = [], centered = false, dark = false }) {
  return (
    <div
      className={`flex flex-wrap gap-2.5 ${
        centered ? "justify-center" : ""
      }`}
    >
      {items.map((item) => (
        <span
          key={item}
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium leading-relaxed ${
            dark
              ? "border-[#D4AF6A]/20 bg-[#D4AF6A]/10 text-[#E8CB92]"
              : "border-emerald-700/15 bg-emerald-50/70 text-emerald-700"
          }`}
        >
          <FiCheckCircle className="shrink-0 text-sm" />
          {item}
        </span>
      ))}
    </div>
  );
}

/* ================= CTA BUTTON ================= */

function ActionLink({
  to,
  children,
  secondary = false,
  gold = false,
}) {
  return (
    <Link
      to={to}
      className={`group inline-flex min-h-[50px] w-full items-center justify-between gap-5 rounded-xl border py-2 pl-5 pr-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8823C] sm:w-auto ${
        gold
          ? "border-[#D4AF6A] bg-gradient-to-br from-[#E4C68D] to-[#C29C54] !text-[#15130F]"
          : secondary
            ? "border-[#D4AF6A]/30 bg-white/70 !text-[#1C1A17] hover:bg-[#F5EDDF]"
            : "border-[#D4AF6A]/20 bg-[#1C1A17] !text-[#F2E3C8] hover:bg-[#30291F]"
      }`}
    >
      <span>{children}</span>

      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${
          gold
            ? "bg-[#15130F]/10 text-[#15130F]"
            : secondary
              ? "bg-[#D4AF6A]/10 text-[#A8823C]"
              : "bg-[#D4AF6A]/10 text-[#D4AF6A]"
        }`}
      >
        <FiArrowUpRight
          size={18}
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}

/* ================= FEATURE CARD ================= */

function FeatureCard({
  item,
  Icon,
  index,
  badge,
  footer,
  dark = false,
}) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -5 }}
      className={`group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border p-5 transition-all duration-500 sm:p-6 lg:p-7 ${
        dark
          ? "border-[#D4AF6A]/15 bg-gradient-to-br from-[#272219] to-[#1B1813] hover:border-[#D4AF6A]/50"
          : "border-[#D4AF6A]/20 bg-gradient-to-br from-white to-[#FBF7EF] shadow-[0_5px_25px_rgba(28,26,23,0.04)] hover:border-[#D4AF6A]/50 hover:shadow-[0_15px_35px_rgba(28,26,23,0.08)]"
      }`}
    >
      {/* Hover Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#D4AF6A]/[0.05] blur-2xl transition-transform duration-700 group-hover:scale-150"
      />

      {/* Animated Border */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] scale-x-0 bg-gradient-to-r from-transparent via-[#D4AF6A] to-transparent transition-transform duration-500 group-hover:scale-x-100"
      />

      <div className="relative flex items-start justify-between gap-3">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl border text-2xl transition-transform duration-500 group-hover:rotate-6 ${
            dark
              ? "border-[#D4AF6A]/30 bg-gradient-to-br from-[#D4AF6A] to-[#A8823C] text-[#15130F]"
              : "border-[#D4AF6A]/25 bg-[#D4AF6A]/10 text-[#A8823C]"
          }`}
        >
          <Icon aria-hidden="true" />
        </div>

        <span
          aria-hidden="true"
          className="select-none text-4xl font-bold tracking-tighter text-[#D4AF6A]/20 transition-colors duration-300 group-hover:text-[#D4AF6A]/50"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {badge && (
        <span className="mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A8823C]">
          {badge}
        </span>
      )}

      <h3
        className={`relative mt-4 break-words text-lg font-semibold leading-snug sm:text-xl ${
          dark ? "text-[#F8F4EA]" : "text-[#1C1A17]"
        }`}
      >
        {item.title}
      </h3>

      <div className="mt-3 h-px w-9 bg-[#D4AF6A]/50 transition-all duration-500 group-hover:w-16" />

      <p
        className={`relative mt-4 flex-1 text-sm leading-7 ${
          dark ? "text-[#B8B0A1]" : "text-[#6B6459]"
        }`}
      >
        {item.desc}
      </p>

      {footer && (
        <div className="mt-5 flex items-center gap-2 border-t border-[#D4AF6A]/15 pt-4">
          <FiCheckCircle className="shrink-0 text-[#A8823C]" />

          <span
            className={`text-[11px] font-medium ${
              dark ? "text-[#D4AF6A]" : "text-[#A8823C]"
            }`}
          >
            {footer}
          </span>
        </div>
      )}
    </motion.article>
  );
}

/* ================= ABOUT PAGE ================= */

export default function About() {
  const { data, isLoading } = useRandomProducts(24);
  const [imageFailed, setImageFailed] = useState(false);

  const { language } = useLanguage();
  const t = useContent(ABOUT_PAGE_CONTENT);
  const seo = useContent(SEO_CONTENT.about);
  const story = HERITAGE_STORY[language];

  const products = useMemo(
    () => extractList(data, ["products"]),
    [data]
  );

  /* ================= EXISTING IMAGE LOGIC ================= */

  const images = useMemo(() => {
    const urls = new Set();

    products.forEach((product) => {
      if (product?.image) {
        urls.add(getFileUrl(product.image));
      }

      if (product?.gallery) {
        try {
          const gallery = Array.isArray(product.gallery)
            ? product.gallery
            : JSON.parse(product.gallery);

          if (Array.isArray(gallery)) {
            gallery.forEach((img) => {
              if (img) urls.add(getFileUrl(img));
            });
          }
        } catch {
          // Skip malformed gallery JSON safely.
        }
      }
    });

    return [...urls];
  }, [products]);

  const randomImage = useMemo(() => {
    if (images.length === 0) return PLACEHOLDER_IMAGE;

    return images[Math.floor(Math.random() * images.length)];
  }, [images]);

  useEffect(() => {
    setImageFailed(false);
  }, [randomImage]);

  const heroImageSrc = imageFailed
    ? PLACEHOLDER_IMAGE
    : randomImage;

  return (
    <>
      {/* ================= SEO ================= */}

      <Seo
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path="/about"
      />

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE.name,
          alternateName: "नामदेव नर्मदेश्वर शिवलिंग आर्ट",
          url: SITE.url,
          logo: `${SITE.url}/NamdevLogo.webp`,
          description: SITE.description,
          founder: {
            "@type": "Person",
            name: SITE.founder,
          },
          telephone: SITE.phone,
          email: SITE.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: `Post ${SITE.village}, Tehsil ${SITE.tehsil}`,
            addressLocality: SITE.district,
            addressRegion: SITE.state,
            postalCode: SITE.pincode,
            addressCountry: "IN",
          },
        })}
      </script>

      <section className="relative isolate min-h-screen overflow-hidden bg-[#FBF7EF]">

        {/* Global Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-[#D4AF6A]/10 blur-[140px]" />

          <div className="absolute -right-40 top-1/3 h-[450px] w-[450px] rounded-full bg-[#A8823C]/[0.06] blur-[140px]" />

          <div className="absolute -left-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#D4AF6A]/[0.07] blur-[140px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-10 lg:py-16">

          {/* ========================================
              HERO SECTION
          ======================================== */}

          <motion.header
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="relative overflow-hidden rounded-2xl border border-[#D4AF6A]/20 bg-gradient-to-br from-white/80 via-[#FBF7EF] to-[#EFE4D1]/60 px-5 py-10 text-center sm:rounded-[30px] sm:px-10 sm:py-14 lg:px-16 lg:py-20"
          >
            <FaOm
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-10 rotate-[-12deg] text-[240px] text-[#A8823C]/[0.035] sm:text-[360px]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full border border-[#D4AF6A]/15"
            />

            <div className="relative mx-auto max-w-5xl">
              <SectionBadge>{t.heroBadge}</SectionBadge>

              <h1 className="mt-5 break-words text-3xl font-bold leading-[1.15] tracking-tight text-[#1C1A17] sm:mt-6 sm:text-5xl lg:text-6xl xl:text-7xl">
                <span className="block bg-gradient-to-r from-[#8B642B] via-[#A8823C] to-[#C29C54] bg-clip-text text-transparent">
                  {t.heroTitleLine1}
                </span>

                <span className="mt-1 block">
                  {t.heroTitleLine2}
                </span>
              </h1>

              <div className="mt-6 flex items-center justify-center gap-3">
                <span className="h-px w-12 bg-[#D4AF6A]/50" />

                <FaOm className="text-xl text-[#A8823C]" />

                <span className="h-px w-12 bg-[#D4AF6A]/50" />
              </div>

              <h2 className="mx-auto mt-5 max-w-3xl text-base font-medium leading-relaxed text-[#4A453D] sm:text-xl lg:text-2xl">
                {t.heroSubheading}
              </h2>

              <div className="mx-auto mt-6 max-w-4xl space-y-4 text-sm leading-7 text-[#6B6459] sm:text-base sm:leading-8">
                <p>{t.heroParagraph1}</p>
                <p>{t.heroParagraph2}</p>
                <p>{t.heroParagraph3}</p>
              </div>

              <div className="mt-7 sm:mt-9">
                <TrustTags items={t.trustBadges} centered />
              </div>
            </div>
          </motion.header>

          {/* ========================================
              HERITAGE STORY
          ======================================== */}

          <section className="mt-10 sm:mt-14 lg:mt-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={language}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
                className="relative isolate overflow-hidden rounded-2xl border border-[#D4AF6A]/20 bg-[#15130F] p-5 shadow-[0_20px_60px_rgba(28,26,23,0.12)] sm:rounded-[28px] sm:p-8 lg:p-12"
              >
                {/* Background Pattern */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
                  style={{
                    backgroundImage:
                      "linear-gradient(#D4AF6A 1px, transparent 1px), linear-gradient(90deg, #D4AF6A 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />

                <FaOm
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 top-0 -z-10 text-[250px] text-[#D4AF6A]/[0.04]"
                />

                <div className="grid gap-8 lg:grid-cols-[1.5fr_0.8fr] lg:gap-12">

                  {/* Heritage Text */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-3 text-[#D4AF6A]">
                      <FaOm className="text-2xl" />

                      <span className="h-px w-12 bg-[#D4AF6A]/50" />
                    </div>

                    <h2 className="mt-5 text-2xl font-bold leading-tight text-[#F8F4EA] sm:text-3xl lg:text-4xl">
                      {story.heading}
                    </h2>

                    <p className="mt-3 text-xs font-semibold uppercase leading-relaxed tracking-wider text-[#D4AF6A] sm:text-sm">
                      {story.subheading}
                    </p>

                    <div className="mt-6 space-y-4 text-sm leading-7 text-[#C9C2B4] sm:text-base sm:leading-8">
                      {story.paragraphs.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </div>

                  {/* Founder & Address */}
                  <div className="flex min-w-0 flex-col justify-center gap-4">

                    {/* Founder Contact */}
                    <div className="group rounded-2xl border border-[#D4AF6A]/20 bg-white/[0.035] p-5 transition-colors duration-300 hover:border-[#D4AF6A]/50 sm:p-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF6A]/25 bg-[#D4AF6A]/10 text-xl text-[#D4AF6A]">
                        <FiPhone />
                      </div>

                      <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#D4AF6A]">
                        {language === "hi" ? "संपर्क" : "Contact"}
                      </p>

                      <h3 className="mt-2 break-words text-lg font-semibold text-[#F8F4EA] sm:text-xl">
                        {SITE.founder}
                      </h3>

                      <p className="mt-1 text-sm text-[#B8B0A1]">
                        {SITE.founderHindi}
                      </p>

                      <a
                        href={`tel:${SITE.phone}`}
                        className="mt-4 inline-flex items-center gap-2 break-all text-sm font-medium !text-[#D4AF6A] hover:underline"
                      >
                        {SITE.phone}

                        <FiArrowUpRight className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </div>

                    {/* Address */}
                    <div className="rounded-2xl border border-[#D4AF6A]/20 bg-white/[0.035] p-5 transition-colors duration-300 hover:border-[#D4AF6A]/50 sm:p-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF6A]/25 bg-[#D4AF6A]/10 text-xl text-[#D4AF6A]">
                        <FiMapPin />
                      </div>

                      <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#D4AF6A]">
                        {language === "hi" ? "पता" : "Address"}
                      </p>

                      <p className="mt-3 break-words text-sm leading-7 text-[#C9C2B4]">
                        {language === "hi"
                          ? `पोस्ट ${SITE.village}, तहसील ${SITE.tehsil}, जिला ${SITE.district}, ${SITE.state} — ${SITE.pincode}`
                          : `Post ${SITE.village}, Tehsil ${SITE.tehsil}, District ${SITE.district}, ${SITE.state} — ${SITE.pincode}`}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </section>

          {/* ========================================
              CRAFTSMANSHIP STORY
          ======================================== */}

          <section className="mt-12 grid items-center gap-8 sm:mt-16 lg:mt-24 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">

            {/* Image Side */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="relative min-w-0"
            >
              <div className="relative pb-3 pr-3 sm:pb-5 sm:pr-5">

                {/* Offset Frame */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 left-3 top-3 rounded-2xl border border-[#D4AF6A]/50 sm:left-5 sm:top-5 sm:rounded-[28px]"
                />

                <div className="group relative h-[340px] overflow-hidden rounded-2xl border border-[#D4AF6A]/20 bg-[#15130F] shadow-[0_15px_45px_rgba(28,26,23,0.12)] sm:h-[460px] sm:rounded-[28px] lg:h-[540px]">
                  {isLoading ? (
                    <Skeleton.Image
                      active
                      className="!h-full !w-full"
                    />
                  ) : (
                    <>
                      <motion.img
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.6 }}
                        src={heroImageSrc}
                        loading="lazy"
                        decoding="async"
                        onError={() => setImageFailed(true)}
                        alt={`Original Narmadeshwar Shivling handcrafted from sacred Narmada River stones by ${SITE.name}, ${SITE.village}, ${SITE.tehsil}, ${SITE.district}, ${SITE.state}`}
                        className="h-full w-full object-cover"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/15" />

                      <div className="pointer-events-none absolute inset-3 rounded-xl border border-white/20 sm:inset-4 sm:rounded-2xl" />

                      <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8">
                        <FaOm className="mb-3 text-2xl text-[#D4AF6A]" />

                        <p className="text-xs font-medium uppercase tracking-wider text-[#D4AF6A]">
                          {t.heritageHighlightBadge}
                        </p>

                        <h3 className="mt-2 text-xl font-semibold leading-snug text-[#F8F4EA] sm:text-2xl">
                          {t.heritageHighlightTitleLine1}
                        </h3>
                      </div>
                    </>
                  )}

                  {/* Generations Badge */}
                  <div className="absolute right-5 top-5 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-[#D4AF6A]/60 bg-[#15130F]/85 text-center shadow-xl backdrop-blur-md sm:right-7 sm:top-7 sm:h-24 sm:w-24">
                    <span className="text-3xl font-bold leading-none text-[#D4AF6A] sm:text-4xl">
                      4
                    </span>

                    <span className="mt-1 text-[10px] font-medium text-[#F2E3C8] sm:text-xs">
                      {language === "hi"
                        ? "पीढ़ियां"
                        : "Generations"}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Story Content */}
            <div className="min-w-0">
              <SectionHeading
                badge={t.storyBadge}
                title1={t.storyTitleLine1}
                title2={t.storyTitleLine2}
                centered={false}
              />

              <div className="mt-6 space-y-4 text-sm leading-7 text-[#6B6459] sm:text-base sm:leading-8">
                <p>{t.storyParagraph1}</p>
                <p>{t.storyParagraph2}</p>
                <p>{t.storyParagraph3}</p>
              </div>
            </div>
          </section>

          {/* ========================================
              HERITAGE HIGHLIGHT
          ======================================== */}

          <motion.section
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="relative mt-8 overflow-hidden rounded-2xl border border-[#D4AF6A]/25 bg-gradient-to-br from-white/80 to-[#EFE4D1]/60 p-5 sm:mt-10 sm:rounded-[26px] sm:p-8 lg:p-10"
          >
            <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-10">
              <div className="min-w-0">
                <SectionBadge>
                  {t.heritageHighlightBadge}
                </SectionBadge>

                <h2 className="mt-4 text-xl font-bold leading-snug text-[#1C1A17] sm:text-3xl">
                  {t.heritageHighlightTitleLine1}

                  <span className="mt-1 block text-[#A8823C]">
                    {t.heritageHighlightTitleLine2}
                  </span>
                </h2>

                <p className="mt-4 max-w-3xl text-sm leading-7 text-[#6B6459] sm:text-base sm:leading-8">
                  {t.heritageHighlightDescription}
                </p>

                <div className="mt-5">
                  <TrustTags items={t.heritageHighlightBadges} />
                </div>
              </div>

              <div className="flex flex-col items-start gap-3 lg:max-w-[260px]">
                <ActionLink to="/products">
                  {t.heritageHighlightCta}
                </ActionLink>

                <p className="text-xs leading-6 text-[#8A8377]">
                  {t.heritageHighlightNote}
                </p>
              </div>
            </div>
          </motion.section>

          {/* ========================================
              MISSION SECTION
          ======================================== */}

          <section className="mt-14 sm:mt-20 lg:mt-24">
            <SectionHeading
              badge={t.missionBadge}
              title1={t.missionTitleLine1}
              title2={t.missionTitleLine2}
              description={t.missionDescription}
            />

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: "some" }}
              variants={stagger}
              className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-3"
            >
              {t.missionCards.map((item, i) => (
                <FeatureCard
                  key={item.title}
                  item={item}
                  index={i}
                  Icon={MISSION_ICONS[i] || BankOutlined}
                  badge={t.missionCardBadge}
                  footer={t.missionCardFooter}
                />
              ))}
            </motion.div>
          </section>

          {/* ========================================
              WHY CHOOSE US
          ======================================== */}

          <section className="mt-14 sm:mt-20 lg:mt-24">
            <SectionHeading
              badge={t.whyBadge}
              title1={t.whyTitleLine1}
              title2={t.whyTitleLine2}
              description={t.whyDescription}
            />

            <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#D4AF6A]/20 bg-[#15130F] p-3 sm:mt-10 sm:rounded-[28px] sm:p-5 lg:p-6">

              <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[#D4AF6A]/[0.08] blur-[120px]" />

              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: "some" }}
                variants={stagger}
                className="relative grid gap-3 min-[480px]:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5"
              >
                {t.whyFeatures.map((item, i) => (
                  <FeatureCard
                    key={item.title}
                    item={item}
                    index={i}
                    Icon={
                      WHY_ICONS[i] ||
                      SafetyCertificateOutlined
                    }
                    footer={t.whyFeatureFooter}
                    dark
                  />
                ))}
              </motion.div>
            </div>
          </section>

          {/* ========================================
              STATISTICS
          ======================================== */}

          <section className="relative mt-14 overflow-hidden rounded-2xl border border-[#D4AF6A]/25 bg-gradient-to-br from-[#F0E4CE] via-[#FBF7EF] to-[#EADCC1] p-5 sm:mt-20 sm:rounded-[28px] sm:p-8 lg:mt-24 lg:p-12">

            <FaOm
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-12 text-[280px] text-[#A8823C]/[0.04]"
            />

            <div className="relative">
              <SectionHeading
                badge={t.statsBadge}
                title1={t.statsTitleLine1}
                title2={t.statsTitleLine2}
                description={t.statsDescription}
              />

              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={stagger}
                className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4"
              >
                {t.stats.map((item, index) => (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    className="group relative flex min-w-0 flex-col items-center overflow-hidden rounded-xl border border-[#D4AF6A]/25 bg-white/75 p-4 text-center shadow-sm transition-all duration-300 hover:border-[#D4AF6A]/60 sm:rounded-2xl sm:p-6"
                  >
                    <span className="absolute right-3 top-2 text-xl font-bold text-[#D4AF6A]/20">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="mt-4 break-all text-2xl font-bold leading-tight tracking-tight text-[#A8823C] sm:text-3xl lg:text-4xl">
                      {item.number}
                    </span>

                    <div className="my-3 h-px w-8 bg-[#D4AF6A]/50 transition-all duration-300 group-hover:w-14" />

                    <h3 className="break-words text-sm font-semibold text-[#1C1A17] sm:text-base">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[11px] leading-5 text-[#6B6459] sm:text-sm sm:leading-6">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* ========================================
              FINAL CTA
          ======================================== */}

          <section className="relative isolate mt-14 overflow-hidden rounded-2xl border border-[#D4AF6A]/25 bg-[#15130F] px-5 py-10 sm:mt-20 sm:rounded-[30px] sm:px-10 sm:py-14 lg:mt-24 lg:px-16 lg:py-16">

            {/* Background Decorations */}
            <div className="pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-[#D4AF6A]/10 blur-[130px]" />

            <div className="pointer-events-none absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-[#A8823C]/10 blur-[130px]" />

            <FaOm
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-[240px] text-[#D4AF6A]/[0.035] sm:text-[420px]"
            />

            <div className="relative">
              <SectionHeading
                badge={t.ctaBadge}
                title1={t.ctaTitleLine1}
                title2={t.ctaTitleLine2}
                description={t.ctaDescription}
                dark
              />

              <div className="mt-6">
                <TrustTags
                  items={t.ctaTrustTags}
                  centered
                  dark
                />
              </div>

              <div className="mx-auto mt-8 flex max-w-xl flex-col justify-center gap-3 sm:mt-10 sm:flex-row">
                <ActionLink to="/products" gold>
                  {t.ctaPrimary}
                </ActionLink>

                <ActionLink to="/contact" secondary>
                  {t.ctaSecondary}
                </ActionLink>
              </div>

              <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-6 text-[#B8B0A1] sm:text-sm">
                {t.ctaFootnote}
              </p>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}