import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Shipping Policy",
  description:
    "Learn about Ascend Biologics order processing, United States shipping rates, and free shipping on qualifying research product orders.",
};

const sections = [
  {
    title: "Introduction",
    paragraphs: [
      "At Ascend Biologics, we aim to process and ship all research compound orders quickly and securely.",
      "This Shipping Policy outlines how orders are processed and the shipping rates currently offered for qualifying United States orders.",
    ],
  },
  {
    title: "01. Order Processing",
    paragraphs: [
      "Orders are typically processed within 1–2 business days after payment is confirmed.",
      "Orders placed on weekends or holidays will be processed the next business day.",
    ],
  },
  {
    title: "02. Shipping Rates",
    paragraphs: [
      "Standard shipping is available for United States orders, and qualifying purchases may receive free standard shipping based on order value.",
    ],
    items: [
      "Standard Shipping (US): Flat rate of $9.95.",
      "Free Shipping: Orders over $200 qualify for free standard shipping within the United States.",
    ],
  },
];

export default function ShippingPolicyPage() {
  return (
    <LegalPage
      title="Shipping Policy"
      sections={sections}
      lastUpdated="March 14, 2026"
    />
  );
}
