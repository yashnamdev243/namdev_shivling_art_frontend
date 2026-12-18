// import React from "react";
// import { SITE } from "../../config/constants";

// export default function LocalBusinessSchema() {
//   const schema = {
//     "@context": "https://schema.org",
//     "@type": "LocalBusiness",
//     name: "Namdev Narmadeshwar Shivling Art",
//     image: `${SITE.url}/images/logo.png`,
//     url: SITE.url,
//     telephone: SITE.phone,
//     email: SITE.email,

//     address: {
//       "@type": "PostalAddress",
//       streetAddress: SITE.address,
//       addressLocality: "Bakawan",
//       addressRegion: "Madhya Pradesh",
//       postalCode: "451113",
//       addressCountry: "IN"
//     },

//     geo: {
//       "@type": "GeoCoordinates",
//       latitude: "22.169555",
//       longitude: "75.8461086"
//     },

//     openingHours: "Mo-Sa 09:00-18:00",

//     priceRange: "$$",

//     sameAs: [
//       SITE.social.facebook,
//       SITE.social.instagram,
//       SITE.social.youtube
//     ]
//   };

//   return (
//     <script
//       type="application/ld+json"
//       dangerouslySetInnerHTML={{
//         __html: JSON.stringify(schema),
//       }}
//     />
//   );
// }

import React from "react";
import { SITE } from "../../config/constants";

export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Store",

    "@id": `${SITE.url}#business`,

    name: "Namdev Narmadeshwar Shivling Art",

    url: SITE.url,

    image: `${SITE.url}/NamdevLogo.webp`,

    logo: `${SITE.url}/NamdevLogo.webp`,

    description:
      "Workshop offering Narmadeshwar Shivlings and sacred sculptures crafted from Narmada river stones, plus related puja and temple items.",

    telephone: SITE.phone,

    email: SITE.email,

    address: {
      "@type": "PostalAddress",
      streetAddress: "Post Mardana",
      addressLocality: "Mardana",
      addressRegion: "Madhya Pradesh",
      postalCode: "451113",
      addressCountry: "IN",
    },

    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    ],

    priceRange: "$$",

    areaServed: ["India"],

    hasMap: "https://maps.app.goo.gl/2jWrqE3ATYfnKpQU7",

    sameAs: Object.values(SITE.social).filter(
      (value) => typeof value === "string" && !value.includes("your"),
    ),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}
