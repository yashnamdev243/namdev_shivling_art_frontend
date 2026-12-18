import { Navigate, useParams } from "react-router-dom";
import Seo from "../../components/common/Seo";
import { SITE } from "../../config/constants";

const PAGES = {
  "narmadeshwar-shivling-guide": {
    title: "Narmadeshwar Shivling Guide",
    description: "Learn about Narmadeshwar Shivlings, natural stone variation, selection considerations and care.",
    h1: "Narmadeshwar Shivling Guide",
    sections: [
      ["What is a Narmadeshwar Shivling?", "Narmadeshwar or Banalinga Shivlings are associated with naturally occurring stones from the Narmada River region. Appearance, finish and natural markings vary from piece to piece."],
      ["Natural patterns", "A stone may appear to show motifs or natural marks. Interpretations vary and no symbol or pattern should be represented as guaranteed or scientifically verified."],
      ["Selection and use", "Choose based on purpose, available space, dimensions, Jaladhari compatibility and worship guidance from the buyer's family or priest."],
      ["Care", "Follow the care method recommended by the workshop for the specific stone and finish; avoid assumptions that every stone or polish requires the same treatment."],
    ],
  },
  "faq": {
    title: "Narmadeshwar Shivling FAQ",
    description: "Frequently asked questions about selection, sizes, custom orders and shipping.",
    h1: "Frequently Asked Questions",
    sections: [
      ["Which sizes are available?", "Size options can include small pieces and larger custom orders. Availability and feasibility depend on the piece and workshop capacity."],
      ["Can I place a custom or temple order?", "Custom and bulk enquiries can be discussed with the workshop, including dimensions, design requirements and logistics."],
      ["Does shipping cover India?", "Shipping arrangements and eligibility should be confirmed for the selected item and destination before purchase."],
      ["How should I choose a Jaladhari?", "Compatibility depends on the Shivling dimensions and the Jaladhari design; confirm fit with the workshop before ordering."],
    ],
  },
  "shipping-policy": {
    title: "Shipping and Delivery",
    description: "Shipping, packing and delivery information for Narmadeshwar Shivling orders.",
    h1: "Shipping and Delivery",
    sections: [
      ["India shipping", "Delivery availability, charges, estimated timelines and carrier arrangements are confirmed by the workshop for the specific item and destination."],
      ["Packing", "Fragile, heavy and oversized pieces require appropriate packing and transport planning. Packing and handling terms should be confirmed before dispatch."],
      ["Large and temple orders", "Large or installation-scale orders require separate feasibility, transport, receiving and installation discussions."],
      ["Damage or delay", "Inspect a shipment promptly on arrival and contact the workshop with photographs and carrier details if there is visible damage or an exception."],
    ],
  },
  "custom-temple-bulk-orders": {
    title: "Custom, Temple and Bulk Orders",
    description: "Enquire about custom sizes, temple supply and bulk orders from Namdev Narmadeshwar Shivling Art.",
    h1: "Custom, Temple and Bulk Orders",
    sections: [
      ["Custom sizes", "Custom dimensions, design and finish can be discussed subject to material availability and workshop feasibility."],
      ["Temple projects", "Provide intended location, dimensions, access, transport and installation requirements for a project-specific feasibility discussion."],
      ["Bulk orders", "For bulk or repeat orders, share quantity, required dimensions, finish, timeline and destination for a quotation."],
      ["Enquiry", `Contact ${SITE.phone} or use the website enquiry form for a project-specific discussion.`],
    ],
  },
};

export default function SEOInfoPage() {
  const { slug } = useParams();
  const page = PAGES[slug];
  if (!page) return <Navigate to="/404" replace />;
  const faqs = page.sections.map(([name, text]) => ({
    "@type": "Question",
    name,
    acceptedAnswer: { "@type": "Answer", text },
  }));
  return (
    <>
      <Seo
        title={page.title}
        description={page.description}
        path={`/${slug}`}
        schema={[
          { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
            { "@type": "ListItem", position: 2, name: page.title, item: `${SITE.url}/${slug}` },
          ] },
          ...(slug === "faq" ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs }] : []),
        ]}
      />
      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold text-[#1C1A17]">{page.h1}</h1>
        {page.sections.map(([heading, text]) => (
          <section key={heading} className="mt-8">
            <h2 className="text-xl font-semibold text-[#1C1A17]">{heading}</h2>
            <p className="mt-3 leading-7 text-[#4A453D]">{text}</p>
          </section>
        ))}
      </main>
    </>
  );
}
