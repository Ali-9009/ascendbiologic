import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Terms & Conditions",
  description:
    "Review the terms governing purchases, research-use products, and website services at Ascend Biologics.",
};

const sections = [
  {
    title: "Introduction",
    paragraphs: [
      "Welcome to Ascend Biologics. These Terms & Conditions govern your access to our website, purchase of research products, and use of our services.",
      "By accessing our website or placing an order, you agree to these terms. Please review them carefully before making a purchase.",
    ],
  },
  {
    title: "01. Research Use Only",
    paragraphs: [
      "All products offered by Ascend Biologics are intended exclusively for scientific and laboratory research purposes.",
      "Our products are not intended for human or animal consumption, medical treatment, therapeutic applications, or diagnostic use.",
      "Customers are responsible for ensuring that all products are handled, stored, and used appropriately within qualified research environments.",
    ],
  },
  {
    title: "02. Eligibility and Customer Responsibilities",
    paragraphs: [
      "By purchasing from Ascend Biologics, you confirm that you are at least 21 years of age and that the products are being purchased for legitimate scientific or laboratory research purposes.",
    ],
    items: [
      "Provide accurate and complete account and order information.",
      "Follow appropriate laboratory safety and handling procedures.",
      "Comply with applicable laws and regulations.",
      "Do not use products for personal, clinical, or unauthorized applications.",
    ],
  },
  {
    title: "03. Product Information and Documentation",
    paragraphs: [
      "We aim to provide accurate product descriptions, specifications, images, and available analytical documentation.",
      "Certificates of Analysis and related laboratory documentation may vary by product and batch. Customers should review the relevant documentation before conducting research.",
      "Product information provided on our website does not constitute medical, pharmaceutical, or therapeutic advice.",
    ],
  },
  {
    title: "04. Orders and Acceptance",
    paragraphs: [
      "All orders are subject to product availability and acceptance by Ascend Biologics. Receiving an order confirmation does not necessarily guarantee final acceptance or fulfillment.",
      "We reserve the right to decline or cancel orders where necessary, including cases involving incorrect pricing, suspected unauthorized activity, product availability, or violations of these terms, subject to applicable law.",
    ],
  },
  {
    title: "05. Pricing and Payments",
    paragraphs: [
      "All prices displayed on our website are listed in United States Dollars (USD), unless otherwise stated.",
      "Applicable shipping charges, taxes, and discounts will be displayed during checkout. Customers are responsible for reviewing their final order total before completing a purchase.",
      "Product prices, promotional offers, and volume discounts may change without prior notice for future purchases.",
    ],
  },
  {
    title: "06. Shipping and Delivery",
    paragraphs: [
      "Orders are processed and shipped according to our applicable Shipping Policy. Estimated delivery times are provided for convenience and are not guaranteed.",
      "Customers are responsible for providing accurate shipping information. Delays may occur due to carrier operations, weather conditions, holidays, or other circumstances beyond our reasonable control.",
    ],
  },
  {
    title: "07. Returns, Refunds and Cancellations",
    paragraphs: [
      "Return, refund, and cancellation requests are handled in accordance with our published Refund and Return Policy and applicable consumer protection requirements.",
      "Due to the specialized nature of research compounds, certain products may be subject to return restrictions relating to product integrity, storage conditions, and laboratory safety.",
      "Customers should contact our support team if an order arrives damaged, incorrect, or incomplete.",
    ],
  },
  {
    title: "08. Account Security",
    paragraphs: [
      "Customers are responsible for maintaining the confidentiality of their account credentials and protecting access to their accounts.",
      "If you suspect unauthorized access or activity involving your account, please notify our support team promptly.",
    ],
  },
  {
    title: "09. Intellectual Property",
    paragraphs: [
      "Website content, branding, logos, product imagery, graphics, and written materials owned by or licensed to Ascend Biologics are protected by applicable intellectual property laws.",
      "Unauthorized reproduction, modification, distribution, or commercial use of protected materials is prohibited unless expressly permitted by the relevant rights holder or applicable law.",
    ],
  },
  {
    title: "10. Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, Ascend Biologics is not responsible for losses resulting from improper handling, unauthorized use, incorrect storage, or use of products outside their intended research purposes.",
      "Research outcomes may vary depending on laboratory conditions, methodology, and experimental procedures. We do not guarantee specific experimental results.",
      "Nothing in these terms excludes or limits liability where such exclusion or limitation is prohibited by law.",
    ],
  },
  {
    title: "11. Privacy and Personal Information",
    paragraphs: [
      "Personal information collected through our website is handled in accordance with our Privacy Policy.",
      "Please review our Privacy Policy for information about data collection, usage, retention, and your available privacy choices.",
    ],
  },
  {
    title: "12. Changes to These Terms",
    paragraphs: [
      "Ascend Biologics may update these Terms & Conditions from time to time to reflect changes in business operations, website functionality, or applicable requirements.",
      "Updated terms will be published on this page with a revised effective date. Changes will apply in accordance with applicable law.",
    ],
  },
  {
    title: "13. Contact Information",
    paragraphs: [
      "For questions regarding these Terms & Conditions, please contact our support team.",
    ],
    items: [
      "Email: research@ascendbiologic.com",
      "WhatsApp: +1 (951) 373-1699",
      "Business Hours: Monday – Friday | 9:00 AM – 5:00 PM PST",
    ],
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" sections={sections} />;
}
