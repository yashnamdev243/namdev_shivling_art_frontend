// import { Form, Input, Button, Select } from "antd";
// import {
//   PhoneOutlined,
//   MailOutlined,
//   EnvironmentOutlined,
//   WhatsAppOutlined,
// } from "@ant-design/icons";
// import { motion } from "framer-motion";
// import { useMutation } from "@tanstack/react-query";
// import toast from "react-hot-toast";
// import { useMemo, useState } from "react";

// import Seo from "../../components/common/Seo";
// import contactService from "../../services/contactService";
// import { SITE } from "../../config/constants";
// import { CONTACT_PAGE_CONTENT, SEO_CONTENT } from "../../config/content";
// import { useContent } from "../../context/LanguageContext";
// import {
//   FaMapMarkerAlt,
//   FaDirections,
//   FaOm,
//   FaLandmark,
//   FaClock,
// } from "react-icons/fa";
// import {
//   FiCheckCircle,
//   FiHelpCircle,
//   FiMail,
//   FiMinus,
//   FiPhone,
//   FiPlus,
//   FiSend,
//   FiUser,
// } from "react-icons/fi";
// import LocalBusinessSchema from "../../components/common/LocalBusinessSchema";

// const GOOGLE_MAPS_EMBED_SRC =
//   "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4281.799203649841!2d75.8461086!3d22.169555!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396285fe663a371b%3A0xd15c87bf6c844939!2sNamdev%20Shivling%20Art%20Puratan!5e1!3m2!1sen!2sin!4v1785172586288!5m2!1sen!2sin";

// const GOOGLE_MAPS_DIRECTIONS_URL = "https://maps.app.goo.gl/2jWrqE3ATYfnKpQU7";

// // Icons for the 4 map feature cards, in the same order as
// // CONTACT_PAGE_CONTENT.mapFeatureCards.
// const MAP_FEATURE_ICONS = [FaMapMarkerAlt, FaOm, FaLandmark, FaClock];

// export default function Contact() {
//   const [form] = Form.useForm();
//   const [openFAQ, setOpenFAQ] = useState(null);

//   const t = useContent(CONTACT_PAGE_CONTENT);
//   const seo = useContent(SEO_CONTENT.contact);

//   const { mutateAsync, isPending } = useMutation({
//     mutationFn: contactService.send,
//   });

//   // Build the left-column contact cards defensively — if a value isn't
//   // configured in SITE (e.g. WhatsApp link missing in a given deployment),
//   // skip the card instead of rendering a dead / empty link. Titles/labels
//   // come from the active language via `t.contactCardTitles`.
//   const contactItems = useMemo(() => {
//     const items = [];

//     if (SITE.phone && SITE.phoneRaw) {
//       items.push({
//         key: "phone",
//         icon: <PhoneOutlined aria-hidden="true" />,
//         title: t.contactCardTitles.phone,
//         value: SITE.phone,
//         href: `tel:${SITE.phoneRaw}`,
//         external: false,
//         color: "bg-blue-100 text-blue-600",
//       });
//     }

//     if (SITE.email) {
//       items.push({
//         key: "email",
//         icon: <MailOutlined aria-hidden="true" />,
//         title: t.contactCardTitles.email,
//         value: SITE.email,
//         href: `mailto:${SITE.email}`,
//         external: false,
//         color: "bg-red-100 text-red-600",
//       });
//     }

//     if (SITE.social?.whatsapp) {
//       items.push({
//         key: "whatsapp",
//         icon: <WhatsAppOutlined aria-hidden="true" />,
//         title: t.contactCardTitles.whatsapp,
//         value: t.contactCardValues.whatsapp,
//         href: SITE.social.whatsapp,
//         external: true,
//         color: "bg-green-100 text-green-600",
//       });
//     }

//     return items;
//   }, [t]);

//   const v = t.formFields.validation;

//   const onFinish = async (values) => {
//     const payload = {
//       name: values.name.trim(),
//       phone: values.phone.trim(),
//       email: values.email.trim(),
//       subject: values.subject,
//       message: values.message.trim(),
//     };

//     try {
//       const response = await mutateAsync(payload);
//       toast.success(response?.message || "Your inquiry has been sent.");
//       form.resetFields();
//     } catch (error) {
//       toast.error(
//         error?.response?.data?.message ||
//           error?.message ||
//           "Something went wrong. Please try again.",
//       );
//     }
//   };

//   // `item.color` still drives which module gets a subtle accent — every
//   // card resolves to the same restrained gold/neutral treatment except
//   // WhatsApp, which keeps a quiet green nod since it's an external service
//   // people recognize instantly.
//   const iconTreatment = {
//     "bg-blue-100 text-blue-600": "border-[#D4AF6A]/25 bg-[#A8823C]/[0.06] text-[#A8823C]",
//     "bg-red-100 text-red-600": "border-[#D4AF6A]/25 bg-[#A8823C]/[0.06] text-[#A8823C]",
//     "bg-green-100 text-green-600": "border-emerald-600/25 bg-emerald-50 text-emerald-700",
//   };

//   return (
//     <>
//       <Seo
//         title={seo.title}
//         description={seo.description}
//         keywords={seo.keywords}
//         path="/contact"
//       />

//       <LocalBusinessSchema />

//       <section className="relative overflow-hidden bg-gradient-to-b from-[#FBF7EF] via-white to-white py-16 mt-4 sm:mt-0 sm:py-16 md:py-24 lg:py-28 px-4 sm:px-6 lg:px-8">
//         {/* Background Glow */}
//         <div className="pointer-events-none absolute left-0 top-0 h-56 w-56 rounded-full bg-[#D4AF6A]/[0.08] blur-[100px] sm:h-80 sm:w-80 sm:blur-[130px]" />
//         <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#C9A227]/[0.07] blur-[100px] sm:h-80 sm:w-80 sm:blur-[130px]" />

//         <div className="container mx-auto max-w-7xl px-0 sm:px-5">
//           <div className="mb-12 text-center sm:mb-14">
//             <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.05] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A8823C] sm:px-5 sm:text-sm">
//               {t.badge}
//             </span>

//             <h1 className="mt-6 text-3xl font-extrabold leading-tight text-[#1C1A17] sm:mt-8 sm:text-4xl md:text-5xl lg:text-6xl">
//               <span className="text-[#A8823C]">{t.titleLine1}</span>
//               <br />
//               <span>{t.titleLine2}</span>
//             </h1>

//             <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-[#6B6459] sm:mt-6 sm:text-lg sm:leading-8">
//               {t.description}
//             </p>
//           </div>

//           <div className="my-8 flex flex-wrap justify-center gap-2.5 sm:my-10 sm:gap-4">
//             {t.trustPills.map((pill) => (
//               <div
//                 key={pill}
//                 className="flex items-center gap-1.5 rounded-full border border-[#1C1A17]/10 bg-white px-4 py-1.5 text-xs font-semibold text-[#1C1A17] sm:px-5 sm:py-2 sm:text-base"
//               >
//                 <span className="h-1.5 w-1.5 rounded-full bg-[#A8823C]" aria-hidden="true" />
//                 {pill}
//               </div>
//             ))}
//           </div>

//           <div className="grid gap-8 sm:gap-10 lg:grid-cols-[380px,1fr]">
//             {/* LEFT */}
//             <motion.div
//               initial={{ opacity: 0, x: -32 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               className="space-y-5 sm:space-y-6 lg:sticky lg:top-28 lg:h-fit"
//             >
//               {/* Store Address */}
//               <div className="group relative overflow-hidden rounded-3xl border border-[#1C1A17]/[0.06] bg-white p-5 shadow-[0_4px_20px_rgba(28,26,23,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(28,26,23,0.1)] sm:p-7">
//                 <div className="relative flex gap-4 sm:gap-5">
//                   <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF6A]/25 bg-[#A8823C]/[0.06] text-2xl text-[#A8823C] sm:h-16 sm:w-16 sm:text-3xl">
//                     <EnvironmentOutlined aria-hidden="true" />
//                   </div>

//                   <div className="min-w-0">
//                     <span className="inline-flex rounded-full bg-[#1C1A17]/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#A8823C]">
//                       {t.locationBadge}
//                     </span>

//                     <h2 className="mt-3 text-xl font-bold text-[#1C1A17] sm:text-2xl">
//                       {t.locationTitle}
//                     </h2>

//                     <p className="mt-3 break-words leading-7 text-[#4A453D]">
//                       {SITE.address}
//                     </p>

//                     <p className="mt-3 text-sm text-[#8A8377]">
//                       {t.locationNote}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Contact Cards */}
//               {contactItems.map((item) => (
//                 <motion.a
//                   key={item.key}
//                   href={item.href}
//                   target={item.external ? "_blank" : undefined}
//                   rel={item.external ? "noopener noreferrer" : undefined}
//                   aria-label={`${item.title}: ${item.value}`}
//                   whileHover={{ y: -6 }}
//                   transition={{ duration: 0.2 }}
//                   className="block"
//                 >
//                   <div className="group relative overflow-hidden rounded-3xl border border-[#1C1A17]/[0.06] bg-white p-5 shadow-[0_4px_20px_rgba(28,26,23,0.05)] transition-all duration-300 hover:border-[#D4AF6A]/40 hover:shadow-[0_20px_50px_rgba(28,26,23,0.1)] sm:p-6">
//                     <div className="relative flex items-center gap-4 sm:gap-5">
//                       <div
//                         className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border text-xl transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16 sm:text-2xl ${iconTreatment[item.color]}`}
//                       >
//                         {item.icon}
//                       </div>

//                       <div className="min-w-0 flex-1">
//                         <span className="text-xs font-semibold uppercase tracking-widest text-[#A8823C]">
//                           {t.contactCardLabel}
//                         </span>

//                         <h3 className="mt-1 text-base font-bold text-[#1C1A17] sm:text-lg">
//                           {item.title}
//                         </h3>

//                         <p className="mt-1 truncate text-sm text-[#6B6459] transition duration-300 group-hover:text-[#A8823C] sm:text-base">
//                           {item.value}
//                         </p>

//                         <span className="mt-3 hidden items-center text-sm font-medium text-[#A8823C] opacity-0 transition duration-300 group-hover:opacity-100 sm:inline-flex">
//                           {t.contactCardCta}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.a>
//               ))}
//             </motion.div>

//             {/* RIGHT */}
//             <motion.div
//               initial={{ opacity: 0, x: 32 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//             >
//               <div className="relative overflow-hidden rounded-[24px] border border-[#1C1A17]/[0.06] bg-white shadow-[0_20px_60px_rgba(28,26,23,0.08)] sm:rounded-[32px]">
//                 <div className="relative z-10 border-b border-[#1C1A17]/[0.06] p-5 sm:p-6 lg:p-8">
//                   <div className="flex items-center gap-3 sm:gap-4">
//                     <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#1C1A17] text-[#D4AF6A] sm:h-16 sm:w-16">
//                       <FiSend size={26} aria-hidden="true" />
//                     </div>

//                     <div className="min-w-0">
//                       <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8823C] sm:text-sm sm:tracking-[0.25em]">
//                         {t.formBadge}
//                       </span>

//                       <h2 className="mt-1 text-2xl font-bold text-[#1C1A17] sm:text-3xl md:text-4xl">
//                         {t.formTitle}
//                       </h2>

//                       <p className="mt-2 text-sm text-[#6B6459] sm:text-base">
//                         {t.formSubtitle}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="p-5 sm:p-6 lg:p-8">
//                   <Form
//                     layout="vertical"
//                     form={form}
//                     onFinish={onFinish}
//                     validateTrigger={["onBlur", "onChange"]}
//                     scrollToFirstError
//                     requiredMark={false}
//                   >
//                     <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
//                       <Form.Item
//                         label={
//                           <span className="font-semibold text-[#1C1A17]">
//                             {t.formFields.name}
//                           </span>
//                         }
//                         name="name"
//                         rules={[
//                           { required: true, message: v.nameRequired },
//                           { min: 3, message: v.nameMin },
//                           { max: 50, message: v.nameMax },
//                           {
//                             pattern: /^[A-Za-z\s'-]+$/,
//                             message: v.namePattern,
//                           },
//                         ]}
//                       >
//                         <Input
//                           prefix={<FiUser className="text-[#A8823C]" />}
//                           placeholder={t.formFields.namePlaceholder}
//                           size="large"
//                           autoComplete="name"
//                           className="!h-12 rounded-2xl border-[#1C1A17]/10 bg-[#FBF7EF]/60 transition-all focus:!border-[#A8823C]/50"
//                         />
//                       </Form.Item>

//                       <Form.Item
//                         label={
//                           <span className="font-semibold text-[#1C1A17]">
//                             {t.formFields.phone}
//                           </span>
//                         }
//                         name="phone"
//                         rules={[
//                           { required: true, message: v.phoneRequired },
//                           { pattern: /^[6-9]\d{9}$/, message: v.phonePattern },
//                         ]}
//                       >
//                         <Input
//                           size="large"
//                           type="tel"
//                           inputMode="numeric"
//                           maxLength={10}
//                           autoComplete="tel"
//                           prefix={<FiPhone className="text-[#A8823C]" />}
//                           placeholder={t.formFields.phonePlaceholder}
//                           className="!h-12 rounded-2xl border-[#1C1A17]/10 bg-[#FBF7EF]/60 transition-all focus:!border-[#A8823C]/50"
//                         />
//                       </Form.Item>
//                     </div>

//                     <Form.Item
//                       label={
//                         <span className="font-semibold text-[#1C1A17]">
//                           {t.formFields.email}
//                         </span>
//                       }
//                       name="email"
//                       rules={[
//                         { required: true, message: v.emailRequired },
//                         { type: "email", message: v.emailInvalid },
//                       ]}
//                     >
//                       <Input
//                         size="large"
//                         type="email"
//                         autoComplete="email"
//                         prefix={<FiMail className="text-[#A8823C]" />}
//                         placeholder={t.formFields.emailPlaceholder}
//                         className="!h-12 rounded-2xl border-[#1C1A17]/10 bg-[#FBF7EF]/60 transition-all focus:!border-[#A8823C]/50"
//                       />
//                     </Form.Item>

//                     <Form.Item
//                       label={<span className="font-semibold text-[#1C1A17]">{t.formFields.subject}</span>}
//                       name="subject"
//                       rules={[{ required: true, message: v.subjectRequired }]}
//                     >
//                       <Select
//                         size="large"
//                         placeholder={t.formFields.subjectPlaceholder}
//                         className="!h-12 rounded-2xl [&_.ant-select-selector]:!h-12 [&_.ant-select-selector]:!items-center [&_.ant-select-selector]:!border-[#1C1A17]/10 [&_.ant-select-selector]:!bg-[#FBF7EF]/60"
//                         options={t.formFields.subjectOptions.map((label) => ({
//                           label,
//                           value: label,
//                         }))}
//                       />
//                     </Form.Item>

//                     <Form.Item
//                       label={
//                         <span className="font-semibold text-[#1C1A17]">
//                           {t.formFields.message}
//                         </span>
//                       }
//                       name="message"
//                       rules={[
//                         { required: true, message: v.messageRequired },
//                         { min: 20, message: v.messageMin },
//                         { max: 500, message: v.messageMax },
//                       ]}
//                     >
//                       <Input.TextArea
//                         rows={6}
//                         placeholder={t.formFields.messagePlaceholder}
//                         maxLength={500}
//                         showCount
//                         className="rounded-2xl border-[#1C1A17]/10 bg-[#FBF7EF]/60"
//                       />
//                     </Form.Item>

//                     <div className="mb-8 rounded-2xl border border-emerald-700/15 bg-emerald-50/50 p-4 sm:p-5">
//                       <div className="flex items-start gap-3">
//                         <FiCheckCircle
//                           className="mt-1 shrink-0 text-emerald-700"
//                           size={20}
//                           aria-hidden="true"
//                         />
//                         <div>
//                           <h4 className="font-semibold text-[#1C1A17]">{t.whyContactTitle}</h4>
//                           <p className="mt-1 text-sm leading-6 text-[#6B6459]">
//                             {t.whyContactDescription}
//                           </p>
//                         </div>
//                       </div>
//                     </div>

//                     <Button
//                       htmlType="submit"
//                       loading={isPending}
//                       disabled={isPending}
//                       block
//                       size="large"
//                       className="group !h-14 !rounded-2xl !border-0 !bg-[#1C1A17] !text-base !text-[#F2E3C8] font-medium shadow-none transition-all duration-200 hover:!-translate-y-0.5 hover:!bg-[#2A2620] disabled:!opacity-70 sm:!h-16 sm:!text-lg"
//                     >
//                       <div className="flex items-center justify-center gap-2 sm:gap-3">
//                         <FiSend
//                           className="text-[#D4AF6A] transition group-hover:translate-x-1"
//                           aria-hidden="true"
//                         />
//                         <span>
//                           {isPending ? t.submitButtonLoading : t.submitButton}
//                         </span>
//                       </div>
//                     </Button>

//                     <p className="mt-4 text-center text-xs text-[#8A8377] sm:text-sm">
//                       {t.privacyNote}
//                     </p>
//                   </Form>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       <section className="relative bg-gradient-to-b from-white to-[#F7F2E7] py-16 sm:py-24">
//         <div className="mx-auto max-w-5xl px-4 sm:px-5">
//           <div className="text-center">
//             <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.05] px-4 py-1.5 text-xs font-semibold text-[#A8823C] sm:px-5 sm:py-2 sm:text-base">
//               {t.faqBadge}
//             </span>

//             <h2 className="mt-5 text-3xl font-bold text-[#1C1A17] sm:mt-6 sm:text-4xl md:text-5xl">
//               {t.faqTitleLine1}
//               <span className="block text-[#A8823C]">{t.faqTitleLine2}</span>
//             </h2>

//             <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-[#6B6459] sm:mt-5 sm:text-lg sm:leading-8">
//               {t.faqDescription}
//             </p>
//           </div>

//           <div className="mt-10 sm:mt-14">
//             {t.faqs.map((faq, index) => {
//               const open = openFAQ === index;
//               const panelId = `faq-panel-${index}`;
//               const buttonId = `faq-button-${index}`;

//               return (
//                 <motion.div
//                   key={faq.question}
//                   layout
//                   transition={{
//                     layout: { duration: 0.3 },
//                     default: { duration: 0.25 },
//                   }}
//                   className="border-b border-[#1C1A17]/[0.08]"
//                 >
//                   <button
//                     id={buttonId}
//                     type="button"
//                     onClick={() => setOpenFAQ(open ? null : index)}
//                     aria-expanded={open}
//                     aria-controls={panelId}
//                     className="group flex w-full items-center gap-4 py-5 text-left sm:gap-6 sm:py-6"
//                   >
//                     <span className="shrink-0 text-sm font-semibold text-[#D4AF6A] sm:text-base">
//                       {String(index + 1).padStart(2, "0")}
//                     </span>

//                     <h3 className="min-w-0 flex-1 text-base font-semibold text-[#1C1A17] transition group-hover:text-[#A8823C] sm:text-lg">
//                       {faq.question}
//                     </h3>

//                     <motion.span
//                       animate={{ rotate: open ? 45 : 0 }}
//                       transition={{ duration: 0.2 }}
//                       className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#1C1A17]/10 text-[#1C1A17] sm:h-9 sm:w-9"
//                     >
//                       {open ? (
//                         <FiMinus size={16} aria-hidden="true" />
//                       ) : (
//                         <FiPlus size={16} aria-hidden="true" />
//                       )}
//                     </motion.span>
//                   </button>

//                   <motion.div
//                     id={panelId}
//                     role="region"
//                     aria-labelledby={buttonId}
//                     initial={false}
//                     animate={{
//                       height: open ? "auto" : 0,
//                       opacity: open ? 1 : 0,
//                     }}
//                     transition={{ duration: 0.3 }}
//                     className="overflow-hidden"
//                   >
//                     <div className="flex gap-4 pb-6 pl-9 pr-4 sm:gap-6 sm:pl-14">
//                       <FiCheckCircle
//                         className="mt-1 shrink-0 text-emerald-700"
//                         size={16}
//                         aria-hidden="true"
//                       />
//                       <p className="min-w-0 leading-7 text-[#6B6459]">
//                         {faq.answer}
//                       </p>
//                     </div>
//                   </motion.div>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </div>

//         {/* Google Map */}
//         <motion.section
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="relative mt-16 overflow-hidden sm:mt-28"
//         >
//           <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//             <div className="mx-auto max-w-4xl text-center">
//               <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF6A]/25 bg-[#A8823C]/[0.05] px-4 py-1.5 text-xs font-semibold text-[#A8823C] sm:px-5 sm:py-2 sm:text-sm">
//                 <FaMapMarkerAlt aria-hidden="true" />
//                 {t.mapBadge}
//               </span>

//               <h2 className="mt-5 text-3xl font-bold leading-tight text-[#1C1A17] sm:mt-6 sm:text-4xl md:text-5xl">
//                 {t.mapTitleLine1}
//                 <span className="block text-[#A8823C]">{t.mapTitleLine2}</span>
//               </h2>

//               <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-[#6B6459] sm:mt-6 sm:text-lg sm:leading-8">
//                 {t.mapDescription}
//               </p>
//             </div>

//             {/* Map */}
//             <div className="relative mt-10 overflow-hidden rounded-[4px] border border-[#1C1A17]/[0.06] bg-white p-2 shadow-[0_20px_60px_rgba(28,26,23,0.1)] sm:mt-14 sm:rounded-[8px] sm:p-3">
//               <iframe
//                 src={GOOGLE_MAPS_EMBED_SRC}
//                 loading="lazy"
//                 allowFullScreen
//                 title={`${SITE.name} Google Map`}
//                 className="h-[260px] w-full rounded-sm sm:h-[320px] sm:rounded-md md:h-[580px]"
//               />

//               {/* Floating Card (desktop) */}
//               <div className="absolute bottom-6 left-6 hidden rounded-md bg-white/95 p-6 shadow-2xl backdrop-blur-lg lg:block">
//                 <h3 className="text-xl font-bold text-[#1C1A17]">{SITE.name}</h3>
//                 <p className="mt-2 text-[#6B6459]">
//                   {SITE.district}, {SITE.state}
//                 </p>
//                 <a
//                   href={GOOGLE_MAPS_DIRECTIONS_URL}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1C1A17] px-5 py-3 font-medium text-[#F2E3C8] transition hover:-translate-y-0.5"
//                 >
//                   <FaDirections aria-hidden="true" />
//                   {t.directions}
//                 </a>
//               </div>
//             </div>

//             {/* Directions card (mobile / tablet) */}
//             <div className="mt-4 flex justify-center lg:hidden">
//               <a
//                 href={GOOGLE_MAPS_DIRECTIONS_URL}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1A17] px-5 py-3 text-sm font-medium text-[#F2E3C8] shadow-none transition hover:-translate-y-0.5 sm:w-auto"
//               >
//                 <FaDirections aria-hidden="true" />
//                 {t.directions}
//               </a>
//             </div>

//             {/* Feature Cards */}
//             <div className="mb-10 mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-4">
//               {t.mapFeatureCards.map((card, i) => {
//                 const Icon = MAP_FEATURE_ICONS[i];

//                 return (
//                   <div
//                     key={card.title}
//                     className="rounded-md border border-[#1C1A17]/[0.08] bg-white p-5 shadow-[0_4px_20px_rgba(28,26,23,0.04)] transition hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(28,26,23,0.1)] sm:p-7"
//                   >
//                     <Icon
//                       className="text-2xl text-[#A8823C] sm:text-3xl"
//                       aria-hidden="true"
//                     />
//                     <h3 className="mt-3 text-base font-bold text-[#1C1A17] sm:mt-4 sm:text-lg">
//                       {card.title}
//                     </h3>
//                     <p className="mt-1.5 text-sm text-[#6B6459] sm:mt-2 sm:text-base">
//                       {card.desc}
//                     </p>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </motion.section>
//       </section>
//     </>
//   );
// }


import { Form, Input, Button, Select } from "antd";
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  WhatsAppOutlined,
} from "@ant-design/icons";

import { motion, AnimatePresence } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useMemo, useState } from "react";

import {
  FaMapMarkerAlt,
  FaDirections,
  FaOm,
  FaLandmark,
  FaClock,
} from "react-icons/fa";

import {
  FiCheckCircle,
  FiHelpCircle,
  FiMail,
  FiMinus,
  FiPhone,
  FiPlus,
  FiSend,
  FiUser,
  FiArrowUpRight,
} from "react-icons/fi";

import Seo from "../../components/common/Seo";
import LocalBusinessSchema from "../../components/common/LocalBusinessSchema";
import contactService from "../../services/contactService";

import { SITE } from "../../config/constants";
import {
  CONTACT_PAGE_CONTENT,
  SEO_CONTENT,
} from "../../config/content";

import { useContent } from "../../context/LanguageContext";

/* ================= GOOGLE MAPS ================= */

const GOOGLE_MAPS_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4281.799203649841!2d75.8461086!3d22.169555!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396285fe663a371b%3A0xd15c87bf6c844939!2sNamdev%20Shivling%20Art%20Puratan!5e1!3m2!1sen!2sin!4v1785172586288!5m2!1sen!2sin";

const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://maps.app.goo.gl/2jWrqE3ATYfnKpQU7";

const MAP_FEATURE_ICONS = [
  FaMapMarkerAlt,
  FaOm,
  FaLandmark,
  FaClock,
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
      duration: 0.5,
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

/* ================= FORM STYLES ================= */

const INPUT_CLASS = `
  !h-12
  !rounded-xl
  !border-[#D4AF6A]/25
  !bg-[#FBF7EF]/70
  !shadow-none
  transition-all
  duration-300
  hover:!border-[#A8823C]/60
  focus:!border-[#A8823C]
  focus-within:!border-[#A8823C]
  [&_.ant-input]:!bg-transparent
  [&_.ant-input-prefix]:!mr-3
`;

const SELECT_CLASS = `
  !h-12
  !w-full
  [&_.ant-select-selector]:!h-12
  [&_.ant-select-selector]:!rounded-xl
  [&_.ant-select-selector]:!border-[#D4AF6A]/25
  [&_.ant-select-selector]:!bg-[#FBF7EF]/70
  [&_.ant-select-selector]:!shadow-none
  [&_.ant-select-selector]:!items-center
  hover:[&_.ant-select-selector]:!border-[#A8823C]/60
`;

const TEXTAREA_CLASS = `
  !rounded-xl
  !border-[#D4AF6A]/25
  !bg-[#FBF7EF]/70
  !shadow-none
  hover:!border-[#A8823C]/60
  focus:!border-[#A8823C]
`;

/* ================= SECTION BADGE ================= */

function SectionBadge({ children, Icon = FaOm }) {
  return (
    <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#D4AF6A]/30 bg-[#D4AF6A]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A8823C] sm:text-xs">
      <Icon
        className="shrink-0 text-sm"
        aria-hidden="true"
      />

      {children}
    </span>
  );
}

/* ================= DECORATIVE DIVIDER ================= */

function GoldDivider() {
  return (
    <div
      aria-hidden="true"
      className="my-5 flex items-center justify-center gap-2.5"
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4AF6A]" />

      <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF6A]" />

      <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4AF6A]" />
    </div>
  );
}

/* ================= SECTION HEADING ================= */

function SectionHeading({
  badge,
  title1,
  title2,
  description,
  Icon,
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={fadeUp}
      className="mx-auto max-w-4xl text-center"
    >
      <SectionBadge Icon={Icon}>
        {badge}
      </SectionBadge>

      <h2 className="mt-5 break-words text-2xl font-bold leading-tight tracking-tight text-[#1C1A17] sm:text-4xl lg:text-5xl">
        {title1}

        <span className="mt-1 block text-[#A8823C]">
          {title2}
        </span>
      </h2>

      <GoldDivider />

      <p className="mx-auto max-w-3xl text-sm leading-7 text-[#6B6459] sm:text-base sm:leading-8">
        {description}
      </p>
    </motion.div>
  );
}

/* ================= FORM LABEL ================= */

function FieldLabel({ children }) {
  return (
    <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#1C1A17] sm:text-sm">
      {children}

      <span
        aria-hidden="true"
        className="text-[#A8823C]"
      >
        *
      </span>
    </span>
  );
}

/* ================= DIRECTIONS BUTTON ================= */

function DirectionsButton({ children, gold = false }) {
  return (
    <a
      href={GOOGLE_MAPS_DIRECTIONS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex min-h-[48px] w-full items-center justify-between gap-4 rounded-xl border py-2 pl-4 pr-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] sm:w-auto ${
        gold
          ? "border-[#D4AF6A] bg-gradient-to-br from-[#E6CA91] to-[#C29C54] !text-[#15130F]"
          : "border-[#D4AF6A]/20 bg-[#1C1A17] !text-[#F2E3C8]"
      }`}
    >
      <span className="flex items-center gap-2">
        <FaDirections aria-hidden="true" />
        {children}
      </span>

      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
          gold
            ? "bg-[#15130F]/10 text-[#15130F]"
            : "bg-[#D4AF6A]/10 text-[#D4AF6A]"
        }`}
      >
        <FiArrowUpRight
          size={18}
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
    </a>
  );
}

/* ================= CONTACT CARD ================= */

function ContactCard({ item, t }) {
  const isWhatsApp = item.key === "whatsapp";

  return (
    <motion.a
      variants={fadeUp}
      whileHover={{ y: -3 }}
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={
        item.external
          ? "noopener noreferrer"
          : undefined
      }
      aria-label={`${item.title}: ${item.value}`}
      className={`group relative block min-w-0 overflow-hidden rounded-xl border p-4 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] sm:rounded-2xl sm:p-5 ${
        isWhatsApp
          ? "border-emerald-500/25 bg-emerald-500/[0.07] hover:border-emerald-500/50"
          : "border-[#D4AF6A]/15 bg-white/[0.035] hover:border-[#D4AF6A]/45 hover:bg-[#D4AF6A]/[0.06]"
      }`}
    >
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Icon */}
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-xl transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12 ${
            isWhatsApp
              ? "border-emerald-500/25 bg-emerald-500/15 text-emerald-400"
              : "border-[#D4AF6A]/20 bg-[#D4AF6A]/10 text-[#D4AF6A]"
          }`}
        >
          {item.icon}
        </div>

        {/* Contact Information */}
        <div className="min-w-0 flex-1">
          <p
            className={`text-[10px] font-semibold uppercase tracking-wider ${
              isWhatsApp
                ? "text-emerald-400"
                : "text-[#D4AF6A]"
            }`}
          >
            {t.contactCardLabel}
          </p>

          <h3 className="mt-1 text-sm font-semibold text-[#F8F4EA] sm:text-base">
            {item.title}
          </h3>

          <p className="mt-1 break-words text-xs leading-5 text-[#C9C2B4] sm:text-sm">
            {item.value}
          </p>
        </div>

        {/* Arrow */}
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ${
            isWhatsApp
              ? "border-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white"
              : "border-[#D4AF6A]/20 text-[#D4AF6A] group-hover:bg-[#D4AF6A] group-hover:text-[#15130F]"
          }`}
        >
          <FiArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </div>

      <div className="mt-3 border-t border-white/[0.06] pt-3">
        <span
          className={`text-[11px] font-medium ${
            isWhatsApp
              ? "text-emerald-400"
              : "text-[#D4AF6A]"
          }`}
        >
          {t.contactCardCta}
        </span>
      </div>
    </motion.a>
  );
}

/* ================= FAQ ITEM ================= */

function FAQItem({ faq, index, open, onToggle }) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <div
      className={`overflow-hidden rounded-xl border transition-all duration-300 sm:rounded-2xl ${
        open
          ? "border-[#D4AF6A]/50 bg-[#FFFCF7] shadow-[0_8px_25px_rgba(168,130,60,0.07)]"
          : "border-[#D4AF6A]/20 bg-white/70 hover:border-[#D4AF6A]/40"
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full items-center gap-3 p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A8823C] sm:gap-4 sm:p-5 lg:p-6"
        >
          {/* Number */}
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold transition-colors duration-300 sm:h-11 sm:w-11 sm:text-sm ${
              open
                ? "border-[#D4AF6A]/40 bg-[#D4AF6A]/15 text-[#A8823C]"
                : "border-[#D4AF6A]/15 bg-[#FBF7EF] text-[#A8823C]"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Question */}
          <span
            className={`min-w-0 flex-1 break-words text-sm font-semibold leading-relaxed transition-colors duration-300 sm:text-base lg:text-lg ${
              open
                ? "text-[#A8823C]"
                : "text-[#1C1A17] group-hover:text-[#A8823C]"
            }`}
          >
            {faq.question}
          </span>

          {/* Toggle */}
          <motion.span
            initial={false}
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 sm:h-9 sm:w-9 ${
              open
                ? "border-[#1C1A17] bg-[#1C1A17] text-[#D4AF6A]"
                : "border-[#D4AF6A]/25 bg-[#FBF7EF] text-[#A8823C]"
            }`}
          >
            {open ? (
              <FiMinus size={17} aria-hidden="true" />
            ) : (
              <FiPlus size={17} aria-hidden="true" />
            )}
          </motion.span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!open}
      >
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
              }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-5 sm:px-5 sm:pb-6 lg:px-6">
                <div className="flex items-start gap-3 rounded-xl border border-[#D4AF6A]/15 bg-[#FBF7EF] p-4 sm:p-5">
                  <FiCheckCircle
                    className="mt-1 shrink-0 text-emerald-700"
                    size={17}
                    aria-hidden="true"
                  />

                  <p className="min-w-0 break-words text-sm leading-7 text-[#6B6459] sm:text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ================= CONTACT PAGE ================= */

export default function Contact() {
  const [form] = Form.useForm();
  const [openFAQ, setOpenFAQ] = useState(null);

  const t = useContent(CONTACT_PAGE_CONTENT);
  const seo = useContent(SEO_CONTENT.contact);

  const { mutateAsync, isPending } = useMutation({
    mutationFn: contactService.send,
  });

  /* ================= EXISTING CONTACT LOGIC ================= */

  const contactItems = useMemo(() => {
    const items = [];

    if (SITE.phone && SITE.phoneRaw) {
      items.push({
        key: "phone",
        icon: <PhoneOutlined aria-hidden="true" />,
        title: t.contactCardTitles.phone,
        value: SITE.phone,
        href: `tel:${SITE.phoneRaw}`,
        external: false,
      });
    }

    if (SITE.email) {
      items.push({
        key: "email",
        icon: <MailOutlined aria-hidden="true" />,
        title: t.contactCardTitles.email,
        value: SITE.email,
        href: `mailto:${SITE.email}`,
        external: false,
      });
    }

    if (SITE.social?.whatsapp) {
      items.push({
        key: "whatsapp",
        icon: <WhatsAppOutlined aria-hidden="true" />,
        title: t.contactCardTitles.whatsapp,
        value: t.contactCardValues.whatsapp,
        href: SITE.social.whatsapp,
        external: true,
      });
    }

    return items;
  }, [t]);

  const v = t.formFields.validation;

  /* ================= EXISTING SUBMIT LOGIC ================= */

  const onFinish = async (values) => {
    const payload = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      subject: values.subject,
      message: values.message.trim(),
    };

    try {
      const response = await mutateAsync(payload);

      toast.success(
        response?.message || "Your inquiry has been sent."
      );

      form.resetFields();
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong. Please try again."
      );
    }
  };

  return (
    <>
      {/* ================= SEO ================= */}

      <Seo
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path="/contact"
      />

      <LocalBusinessSchema />

      <section className="relative isolate min-h-screen overflow-hidden bg-gradient-to-b from-[#FBF7EF] via-[#FFFCF7] to-[#F5EDDF] px-3 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-14">

        {/* ================= BACKGROUND ================= */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#D4AF6A]/10 blur-[130px]" />

          <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-[#A8823C]/[0.07] blur-[140px]" />

          <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#D4AF6A]/10 blur-[130px]" />
        </div>

        <div className="relative mx-auto max-w-7xl">

          {/* ================= HERO ================= */}

          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="relative isolate overflow-hidden rounded-2xl border border-[#D4AF6A]/25 bg-gradient-to-br from-white/80 via-[#FBF7EF] to-[#EDE1CA]/70 px-5 py-10 text-center sm:rounded-[28px] sm:px-10 sm:py-14 lg:px-16 lg:py-16"
          >
            {/* Decorative Om */}
            <FaOm
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-12 -z-10 rotate-[-12deg] text-[220px] text-[#A8823C]/[0.045] sm:text-[340px]"
            />

            {/* Decorative Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-80 w-80 rounded-full border border-[#D4AF6A]/20"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-64 w-64 rounded-full border border-[#D4AF6A]/15"
            />

            <SectionBadge>
              {t.badge}
            </SectionBadge>

            <h1 className="mx-auto mt-5 max-w-5xl break-words text-3xl font-bold leading-tight tracking-tight sm:mt-6 sm:text-5xl lg:text-6xl">
              <span className="block bg-gradient-to-r from-[#8B642B] via-[#A8823C] to-[#C29C54] bg-clip-text text-transparent">
                {t.titleLine1}
              </span>

              <span className="mt-1 block text-[#1C1A17]">
                {t.titleLine2}
              </span>
            </h1>

            <GoldDivider />

            <p className="mx-auto max-w-3xl text-sm leading-7 text-[#6B6459] sm:text-base sm:leading-8 lg:text-lg">
              {t.description}
            </p>

            {/* Trust Pills */}
            <div className="mt-6 flex flex-wrap justify-center gap-2 sm:mt-8 sm:gap-3">
              {t.trustPills.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-700/15 bg-emerald-50/70 px-3.5 py-2 text-[11px] font-medium text-emerald-700 sm:text-xs"
                >
                  <FiCheckCircle
                    className="shrink-0"
                    aria-hidden="true"
                  />

                  {pill}
                </span>
              ))}
            </div>
          </motion.header>

          {/* ================= CONTACT WORKSPACE ================= */}

          <div className="mt-6 grid items-start gap-4 sm:mt-8 sm:gap-6 lg:mt-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)]">

            {/* ================= LEFT PANEL ================= */}

            <motion.aside
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={stagger}
              className="relative isolate min-w-0 overflow-hidden rounded-2xl border border-[#D4AF6A]/20 bg-[#15130F] p-4 shadow-[0_15px_40px_rgba(28,26,23,0.12)] sm:rounded-[26px] sm:p-6 lg:p-7"
            >
              {/* Background Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[#D4AF6A]/10 blur-[100px]"
              />

              <FaOm
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -right-12 -z-10 text-[230px] text-[#D4AF6A]/[0.035]"
              />

              {/* Store Information */}
              <motion.div variants={fadeUp}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/30 bg-gradient-to-br from-[#E6CA91] to-[#C29C54] text-2xl text-[#15130F] sm:h-14 sm:w-14">
                    <EnvironmentOutlined aria-hidden="true" />
                  </div>

                  <span className="rounded-full border border-[#D4AF6A]/20 bg-[#D4AF6A]/10 px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-[#D4AF6A]">
                    {t.locationBadge}
                  </span>
                </div>

                <h2 className="mt-5 break-words text-xl font-bold leading-snug text-[#F8F4EA] sm:text-2xl">
                  {t.locationTitle}
                </h2>

                <div className="mt-3 h-px w-10 bg-[#D4AF6A]/60" />

                <p className="mt-4 break-words text-sm leading-7 text-[#C9C2B4]">
                  {SITE.address}
                </p>

                <p className="mt-3 text-xs leading-6 text-[#B8B0A1] sm:text-sm">
                  {t.locationNote}
                </p>

                <div className="mt-5">
                  <DirectionsButton gold>
                    {t.directions}
                  </DirectionsButton>
                </div>
              </motion.div>

              {/* Divider */}
              <div className="my-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-[#D4AF6A]/20" />

                <FaOm
                  className="text-sm text-[#D4AF6A]/70"
                  aria-hidden="true"
                />

                <span className="h-px flex-1 bg-[#D4AF6A]/20" />
              </div>

              {/* Contact Cards */}
              <div className="grid gap-3 min-[640px]:grid-cols-2 lg:grid-cols-1">
                {contactItems.map((item) => (
                  <ContactCard
                    key={item.key}
                    item={item}
                    t={t}
                  />
                ))}
              </div>
            </motion.aside>

            {/* ================= RIGHT FORM ================= */}

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="min-w-0 overflow-hidden rounded-2xl border border-[#D4AF6A]/20 bg-white/90 shadow-[0_15px_45px_rgba(28,26,23,0.06)] sm:rounded-[26px]"
            >
              {/* Form Header */}
              <div className="relative isolate overflow-hidden border-b border-[#D4AF6A]/20 bg-gradient-to-br from-[#FBF7EF] to-[#EFE4D1]/70 p-5 sm:p-6 lg:p-7">

                <FiSend
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-5 -top-5 -z-10 rotate-[-15deg] text-[150px] text-[#A8823C]/[0.05]"
                />

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/20 bg-[#1C1A17] text-xl text-[#D4AF6A] sm:h-14 sm:w-14 sm:text-2xl">
                    <FiSend aria-hidden="true" />
                  </div>

                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A8823C] sm:text-xs">
                      {t.formBadge}
                    </span>

                    <h2 className="mt-1 break-words text-xl font-bold leading-snug text-[#1C1A17] sm:text-2xl lg:text-3xl">
                      {t.formTitle}
                    </h2>

                    <p className="mt-2 text-xs leading-6 text-[#6B6459] sm:text-sm">
                      {t.formSubtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Form Body */}
              <div className="p-4 sm:p-6 lg:p-7">
                <Form
                  layout="vertical"
                  form={form}
                  onFinish={onFinish}
                  validateTrigger={["onBlur", "onChange"]}
                  scrollToFirstError
                  requiredMark={false}
                  className="[&_.ant-form-item]:!mb-5 [&_.ant-form-item-label]:!pb-2 [&_.ant-form-item-explain-error]:!text-xs"
                >
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 gap-x-4 md:grid-cols-2">

                    {/* Name */}
                    <Form.Item
                      label={
                        <FieldLabel>
                          {t.formFields.name}
                        </FieldLabel>
                      }
                      name="name"
                      rules={[
                        {
                          required: true,
                          message: v.nameRequired,
                        },
                        {
                          min: 3,
                          message: v.nameMin,
                        },
                        {
                          max: 50,
                          message: v.nameMax,
                        },
                        {
                          pattern: /^[A-Za-z\s'-]+$/,
                          message: v.namePattern,
                        },
                      ]}
                    >
                      <Input
                        size="large"
                        autoComplete="name"
                        prefix={
                          <FiUser className="text-base text-[#A8823C]" />
                        }
                        placeholder={
                          t.formFields.namePlaceholder
                        }
                        className={INPUT_CLASS}
                      />
                    </Form.Item>

                    {/* Phone */}
                    <Form.Item
                      label={
                        <FieldLabel>
                          {t.formFields.phone}
                        </FieldLabel>
                      }
                      name="phone"
                      rules={[
                        {
                          required: true,
                          message: v.phoneRequired,
                        },
                        {
                          pattern: /^[6-9]\d{9}$/,
                          message: v.phonePattern,
                        },
                      ]}
                    >
                      <Input
                        size="large"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        autoComplete="tel"
                        prefix={
                          <FiPhone className="text-base text-[#A8823C]" />
                        }
                        placeholder={
                          t.formFields.phonePlaceholder
                        }
                        className={INPUT_CLASS}
                      />
                    </Form.Item>
                  </div>

                  {/* Email */}
                  <Form.Item
                    label={
                      <FieldLabel>
                        {t.formFields.email}
                      </FieldLabel>
                    }
                    name="email"
                    rules={[
                      {
                        required: true,
                        message: v.emailRequired,
                      },
                      {
                        type: "email",
                        message: v.emailInvalid,
                      },
                    ]}
                  >
                    <Input
                      size="large"
                      type="email"
                      autoComplete="email"
                      prefix={
                        <FiMail className="text-base text-[#A8823C]" />
                      }
                      placeholder={
                        t.formFields.emailPlaceholder
                      }
                      className={INPUT_CLASS}
                    />
                  </Form.Item>

                  {/* Subject */}
                  <Form.Item
                    label={
                      <FieldLabel>
                        {t.formFields.subject}
                      </FieldLabel>
                    }
                    name="subject"
                    rules={[
                      {
                        required: true,
                        message: v.subjectRequired,
                      },
                    ]}
                  >
                    <Select
                      size="large"
                      placeholder={
                        t.formFields.subjectPlaceholder
                      }
                      className={SELECT_CLASS}
                      options={t.formFields.subjectOptions.map(
                        (label) => ({
                          label,
                          value: label,
                        })
                      )}
                    />
                  </Form.Item>

                  {/* Message */}
                  <Form.Item
                    label={
                      <FieldLabel>
                        {t.formFields.message}
                      </FieldLabel>
                    }
                    name="message"
                    rules={[
                      {
                        required: true,
                        message: v.messageRequired,
                      },
                      {
                        min: 20,
                        message: v.messageMin,
                      },
                      {
                        max: 500,
                        message: v.messageMax,
                      },
                    ]}
                  >
                    <Input.TextArea
                      rows={5}
                      placeholder={
                        t.formFields.messagePlaceholder
                      }
                      maxLength={500}
                      showCount
                      className={TEXTAREA_CLASS}
                    />
                  </Form.Item>

                  {/* Trust Information */}
                  <div className="mb-6 mt-8 rounded-xl border border-emerald-700/15 bg-emerald-50/60 p-3.5 sm:rounded-2xl sm:p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-700/10 bg-emerald-100/60 text-emerald-700">
                        <FiCheckCircle
                          size={19}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0">
                        <h4 className="text-sm font-semibold text-emerald-800">
                          {t.whyContactTitle}
                        </h4>

                        <p className="mt-1 text-xs leading-6 text-[#6B6459] sm:text-sm">
                          {t.whyContactDescription}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    htmlType="submit"
                    loading={isPending}
                    disabled={isPending}
                    block
                    size="large"
                    className="group !flex !h-14 !items-center !justify-center !rounded-xl !border-0 !bg-[#1C1A17] !px-4 !text-sm !font-semibold !text-[#F2E3C8] !shadow-none transition-all duration-300 hover:!bg-[#30291F] disabled:!bg-[#1C1A17] disabled:!text-[#F2E3C8] disabled:!opacity-70 sm:!h-[58px] sm:!text-base"
                  >
                    <span className="flex w-full items-center justify-center gap-3">
                      {!isPending && (
                        <FiSend
                          className="text-lg text-[#D4AF6A] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      )}

                      <span>
                        {isPending
                          ? t.submitButtonLoading
                          : t.submitButton}
                      </span>
                    </span>
                  </Button>

                  {/* Privacy Note */}
                  <p className="mt-4 text-center text-[11px] leading-6 text-[#8A8377] sm:text-xs">
                    {t.privacyNote}
                  </p>
                </Form>
              </div>
            </motion.div>
          </div>

          {/* ================= FAQ SECTION ================= */}

          <section className="mt-12 sm:mt-16 lg:mt-20">
            <SectionHeading
              badge={t.faqBadge}
              title1={t.faqTitleLine1}
              title2={t.faqTitleLine2}
              description={t.faqDescription}
              Icon={FiHelpCircle}
            />

            <div className="mx-auto mt-7 max-w-4xl space-y-3 sm:mt-10 sm:space-y-4">
              {t.faqs.map((faq, index) => (
                <FAQItem
                  key={faq.question}
                  faq={faq}
                  index={index}
                  open={openFAQ === index}
                  onToggle={() =>
                    setOpenFAQ((current) =>
                      current === index ? null : index
                    )
                  }
                />
              ))}
            </div>
          </section>

          {/* ================= MAP SECTION ================= */}

          <section className="mt-12 sm:mt-16 lg:mt-20">
            <SectionHeading
              badge={t.mapBadge}
              title1={t.mapTitleLine1}
              title2={t.mapTitleLine2}
              description={t.mapDescription}
              Icon={FaMapMarkerAlt}
            />

            {/* Map Container */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mt-7 overflow-hidden rounded-2xl border border-[#D4AF6A]/25 bg-[#15130F] shadow-[0_15px_45px_rgba(28,26,23,0.10)] sm:mt-10 sm:rounded-[28px]"
            >
              <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)]">

                {/* Location Details */}
                <div className="relative isolate flex min-w-0 flex-col justify-center overflow-hidden p-5 sm:p-8 lg:p-9">

                  <FaOm
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 -right-10 -z-10 text-[200px] text-[#D4AF6A]/[0.04]"
                  />

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF6A]/25 bg-[#D4AF6A]/10 text-xl text-[#D4AF6A] sm:h-14 sm:w-14 sm:text-2xl">
                    <FaMapMarkerAlt aria-hidden="true" />
                  </div>

                  <span className="mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF6A] sm:text-xs">
                    {t.locationBadge}
                  </span>

                  <h3 className="mt-3 break-words text-xl font-bold leading-snug text-[#F8F4EA] sm:text-2xl lg:text-3xl">
                    {SITE.name}
                  </h3>

                  <div className="mt-4 h-px w-10 bg-[#D4AF6A]/60" />

                  <p className="mt-4 break-words text-sm leading-7 text-[#C9C2B4]">
                    {SITE.address}
                  </p>

                  <p className="mt-3 text-xs leading-6 text-[#B8B0A1] sm:text-sm">
                    {t.locationNote}
                  </p>

                  <div className="mt-6">
                    <DirectionsButton gold>
                      {t.directions}
                    </DirectionsButton>
                  </div>
                </div>

                {/* Google Map */}
                <div className="min-w-0 bg-[#EDE5D7] p-1.5 sm:p-2 lg:p-3">
                  <iframe
                    src={GOOGLE_MAPS_EMBED_SRC}
                    loading="lazy"
                    allowFullScreen
                    title={`${SITE.name} Google Map`}
                    className="block h-[300px] w-full rounded-xl border-0 sm:h-[400px] lg:h-full lg:min-h-[450px] lg:rounded-2xl"
                  />
                </div>
              </div>
            </motion.div>

            {/* ================= MAP FEATURE CARDS ================= */}

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: "some" }}
              variants={stagger}
              className="mt-5 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:mt-6 sm:gap-4 lg:grid-cols-4"
            >
              {t.mapFeatureCards.map((card, index) => {
                const Icon =
                  MAP_FEATURE_ICONS[index] ||
                  FaMapMarkerAlt;

                return (
                  <motion.article
                    key={card.title}
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-[#D4AF6A]/20 bg-gradient-to-br from-white/90 to-[#FBF7EF] p-4 shadow-[0_4px_20px_rgba(28,26,23,0.04)] transition-all duration-300 hover:border-[#D4AF6A]/50 hover:shadow-[0_12px_30px_rgba(28,26,23,0.08)] sm:rounded-2xl sm:p-5 lg:p-6"
                  >
                    {/* Hover Border */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] scale-x-0 bg-gradient-to-r from-transparent via-[#D4AF6A] to-transparent transition-transform duration-500 group-hover:scale-x-100"
                    />

                    {/* Icon & Number */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/25 bg-[#D4AF6A]/10 text-xl text-[#A8823C] transition-transform duration-300 group-hover:rotate-6 sm:h-12 sm:w-12 sm:text-2xl">
                        <Icon aria-hidden="true" />
                      </div>

                      <span
                        aria-hidden="true"
                        className="select-none text-2xl font-bold tracking-tight text-[#D4AF6A]/25 transition-colors duration-300 group-hover:text-[#D4AF6A]/60 sm:text-3xl"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-4 break-words text-sm font-semibold leading-snug text-[#1C1A17] sm:text-base">
                      {card.title}
                    </h3>

                    <div className="mt-3 h-px w-7 bg-[#D4AF6A]/50 transition-all duration-300 group-hover:w-12" />

                    <p className="mt-3 flex-1 break-words text-xs leading-6 text-[#6B6459] sm:text-sm">
                      {card.desc}
                    </p>
                  </motion.article>
                );
              })}
            </motion.div>
          </section>

          {/* ================= BOTTOM DECORATION ================= */}

          <div
            aria-hidden="true"
            className="mt-10 flex items-center justify-center gap-3 sm:mt-14"
          >
            <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#D4AF6A]/50" />

            <FaOm className="text-xl text-[#A8823C]/70" />

            <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#D4AF6A]/50" />
          </div>
        </div>
      </section>
    </>
  );
}