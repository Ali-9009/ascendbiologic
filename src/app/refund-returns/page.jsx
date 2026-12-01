import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Refund & Reship Policy",
  description:
    "Review Ascend Biologics' refund and reship policy, including damaged orders, lost packages, incorrect items, and replacement shipments.",
};

const sections = [
  {
    title: "Introduction",
    paragraphs: [
      "At Ascend Biologics, we are committed to providing high-quality research compounds and a reliable customer experience.",
      "Due to the nature of research products, all sales are final and the following policy applies to every purchase made through our website.",
    ],
  },
  {
    title: "01. No Returns",
    paragraphs: [
      "All sales are final. For safety and quality assurance reasons, Ascend Biologics does not accept returns on any products.",
    ],
  },
  {
    title: "02. Damaged Orders",
    paragraphs: [
      "If your order arrives damaged during shipping, please contact us within 48 hours of delivery.",
      "Once the issue is verified, we will reship the damaged items at no additional cost.",
      "Please provide the following information when contacting our support team:",
    ],
    items: [
      "Your order number.",
      "Clear photos of the damaged package and product.",
    ],
  },
  {
    title: "03. Lost or Missing Packages",
    paragraphs: [
      "If a package is lost in transit, we will assist in locating the shipment with the carrier.",
      "If the carrier confirms the package is lost, Ascend Biologics will reship the order.",
      "Please note that we are not responsible for packages marked delivered by the shipping carrier.",
    ],
  },
  {
    title: "04. Incorrect Orders",
    paragraphs: [
      "If you receive the wrong item, please contact us within 48 hours of delivery and we will arrange a replacement shipment.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund & Reship Policy"
      sections={sections}
      lastUpdated="March 14, 2026"
    />
  );
}
