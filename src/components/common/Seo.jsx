import { Helmet } from "react-helmet-async";
import { SITE } from "../../config/constants";
import { useLanguage } from "../../context/LanguageContext";

function absoluteUrl(path = "") {
  const configured = SITE.url && !SITE.url.includes("yourdomain")
    ? SITE.url
    : typeof window !== "undefined"
      ? window.location.origin
      : "";
  if (!path) return configured || "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${configured}${path.startsWith("/") ? path : `/${path}`}`;
}

export default function Seo({
  title,
  description,
  keywords,
  noIndex = false,
  path = "",
  image,
  type = "website",
  schema,
  alternatePaths,
}) {
  const { language } = useLanguage();
  const fullTitle = title ? (title.includes(SITE.name) ? title : `${title} | ${SITE.name}`) : SITE.name;
  const metaDescription = description || SITE.description;
  const rawPath = path || (typeof window !== "undefined" ? window.location.pathname : "");
  const cleanPath = rawPath.split("?")[0].split("#")[0];
  const canonicalUrl = absoluteUrl(cleanPath);
  const socialImage = image ? absoluteUrl(image) : absoluteUrl("/NamdevLogo.webp");
  const schemas = Array.isArray(schema) ? schema : schema ? [schema] : [];
  const gscVerification = import.meta.env.VITE_GSC_VERIFICATION;

  return (
    <Helmet htmlAttributes={{ lang: language === "hi" ? "hi-IN" : "en-IN" }}>
      <title>{fullTitle}</title>
      {gscVerification && <meta name="google-site-verification" content={gscVerification} />}
      <meta name="description" content={metaDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large"} />
      <link rel="canonical" href={canonicalUrl} />

      <link rel="alternate" hrefLang="en-IN" href={alternatePaths?.en || canonicalUrl} />
      <link rel="alternate" hrefLang="hi-IN" href={alternatePaths?.hi || canonicalUrl} />
      <link rel="alternate" hrefLang="x-default" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={socialImage} />
      <meta property="og:locale" content={language === "hi" ? "hi_IN" : "en_IN"} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={socialImage} />

      {schemas.map((item, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  );
}
