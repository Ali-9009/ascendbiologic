import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Ascend Biologics collects, uses, protects, and manages your personal information, including your privacy rights and choices.",
};

const sections = [
  {
    title: "Introduction",
    paragraphs: [
      "Ascend Biologics respects your privacy and is committed to protecting the information you provide when visiting our website, contacting our team, or placing an order for research products.",
      "This Privacy Policy explains what information we collect, how it is used, how it may be shared, and the choices available to you regarding your personal data.",
    ],
  },
  {
    title: "01. Information We Collect",
    paragraphs: [
      "We may collect information you provide directly to us, including your name, email address, billing and shipping details, payment-related information submitted through checkout, and any information you include when contacting our support team.",
      "We may also collect technical information automatically when you use our website, such as your IP address, browser type, device information, referring pages, and on-site activity.",
    ],
  },
  {
    title: "02. How We Use Information",
    paragraphs: [
      "Information collected through our website may be used to process orders, verify transactions, communicate about purchases, respond to inquiries, improve website performance, detect misuse, and maintain compliance with internal policies relating to research-use product sales.",
    ],
    items: [
      "Process and fulfill research product orders.",
      "Provide customer and laboratory support.",
      "Maintain site security and fraud prevention.",
      "Improve website performance and usability.",
    ],
  },
  {
    title: "03. Cookies and Website Analytics",
    paragraphs: [
      "Our website may use cookies and similar technologies to support site functionality, understand visitor activity, remember preferences, and improve user experience. Browser settings can typically be adjusted to refuse cookies, though some parts of the website may not function properly if cookies are disabled.",
    ],
  },
  {
    title: "04. Information Sharing",
    paragraphs: [
      "We do not sell personal information. Information may be shared only when reasonably necessary to operate our business, including with payment processors, shipping providers, technical service providers, or when disclosure is required by law, regulation, legal process, or to protect the rights and safety of Ascend Biologics.",
    ],
  },
  {
    title: "05. Data Security",
    paragraphs: [
      "We use reasonable administrative, technical, and organizational safeguards designed to protect personal information from unauthorized access, misuse, or disclosure.",
    ],
  },
  {
    title: "06. Data Retention",
    paragraphs: [
      "We retain information for as long as reasonably necessary to fulfill orders, support legitimate business operations, meet legal obligations, and resolve disputes.",
    ],
  },
  {
    title: "07. Your Rights and Choices",
    paragraphs: [
      "Depending on your location, you may have rights relating to access, correction, deletion, or restriction of certain personal information. You may also request that we update or remove contact information held in our records, subject to legal and operational requirements.",
      "To make a privacy-related request, contact us using the details below and we will review your request in accordance with applicable requirements.",
    ],
  },
  {
    title: "Contact Information",
    paragraphs: [
      "For privacy-related inquiries, please contact our team.",
      "Email: research@ascendbiologic.com",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={sections}
      lastUpdated="March 14, 2026"
    />
  );
}
