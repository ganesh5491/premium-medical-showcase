import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, type LegalBlock } from "@/components/legal-page";
import { SITE } from "@/lib/site";

const title = "Privacy Policy — Quickupp Softech";
const description =
  "How Quickupp Softech collects, uses, stores and protects the information you share through our website, enquiry forms and marketing campaigns.";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPolicy,
});

const blocks: LegalBlock[] = [
  { h2: "1. Introduction" },
  { p: 'Welcome to Quickupp Softech ("Quickupp", "we", "our", or "us").' },
  {
    p: "We respect your privacy and are committed to protecting the personal information you share with us through our website, landing pages, enquiry forms, advertisements and other communication channels.",
  },
  {
    p: "This Privacy Policy explains how we collect, use, store, process and protect your information when you visit our website or interact with our marketing campaigns.",
  },
  {
    p: "By using our website or submitting an enquiry, you acknowledge that you have read this Privacy Policy.",
  },

  { h2: "2. Information We Collect" },
  { p: "We may collect the following categories of information:" },
  { h3: "A. Personal and Business Information" },
  {
    ul: [
      "Full name",
      "Business email address",
      "Contact number",
      "Hospital or clinic name",
      "Business category or speciality",
      "City and business location",
      "Marketing requirements",
      "Advertising budget or investment range",
      "Other information voluntarily provided through enquiry forms",
    ],
  },
  { h3: "B. Technical Information" },
  {
    p: "When you visit our website, certain technical information may be collected automatically, including:",
  },
  {
    ul: [
      "IP address",
      "Browser type and version",
      "Device information",
      "Operating system",
      "Website pages visited",
      "Referral source",
      "Date and time of visits",
      "Website interaction and browsing activity",
    ],
  },
  { h3: "C. Advertising and Analytics Information" },
  {
    p: "We may use advertising and analytics technologies to understand website performance and measure advertising effectiveness.",
  },
  { p: "These may include:" },
  {
    ul: [
      "Google Analytics 4",
      "Google Ads Conversion Tracking",
      "Google Tag Manager",
      "Meta Pixel",
      "Meta Conversions API, where implemented",
      "Other analytics and advertising measurement tools",
    ],
  },
  {
    p: "These technologies may collect information about your interactions with our website, subject to applicable consent requirements and platform policies.",
  },

  { h2: "3. How We Use Your Information" },
  {
    p: "We use the information collected for legitimate business and operational purposes, including:",
  },
  {
    ul: [
      "Responding to enquiries and consultation requests.",
      "Understanding your hospital or clinic's marketing requirements.",
      "Providing information about our digital marketing services.",
      "Preparing customized marketing proposals and quotations.",
      "Scheduling business consultations and meetings.",
      "Contacting you through phone calls, email or WhatsApp regarding your enquiry.",
      "Improving website performance and user experience.",
      "Measuring advertising campaign effectiveness.",
      "Managing customer relationships through our CRM systems.",
      "Preventing spam, fraud and unauthorized activity.",
      "Meeting applicable legal and regulatory obligations.",
    ],
  },
  {
    p: "We do not use your enquiry information for unrelated marketing purposes without an appropriate legal basis or consent where required.",
  },

  { h2: "4. Advertising and Third-Party Tracking Technologies" },
  {
    p: "We use third-party advertising and analytics platforms to understand how visitors interact with our website.",
  },
  { h3: "Google Ads and Google Analytics" },
  { p: "We may use Google services to:" },
  {
    ul: [
      "Measure website traffic.",
      "Understand visitor interactions.",
      "Track form submissions and other conversion events.",
      "Evaluate advertising campaign performance.",
      "Improve the effectiveness of our marketing campaigns.",
    ],
  },
  {
    p: "Google may use cookies or similar technologies in accordance with its own privacy policies and applicable consent requirements.",
  },
  { h3: "Meta Pixel and Meta Advertising Tools" },
  { p: "We may use Meta Pixel and related advertising technologies to:" },
  {
    ul: [
      "Measure advertising performance.",
      "Understand interactions with our website.",
      "Measure campaign conversions.",
      "Improve campaign delivery and reporting where permitted.",
    ],
  },
  {
    p: "We configure these tools to avoid intentionally transmitting sensitive personal information, including medical conditions, patient records, diagnoses or treatment details.",
  },
  { h3: "Third-Party Platforms" },
  {
    p: "Third-party providers process information according to their respective privacy policies and contractual terms.",
  },
  { p: "We do not control the independent privacy practices of these external providers." },

  { h2: "5. How We Share Your Information" },
  { p: "We do not sell your personal information to third parties." },
  {
    p: "We may share information with trusted service providers when necessary to operate our business, including:",
  },
  {
    ul: [
      "CRM and customer management providers.",
      "Website hosting and infrastructure providers.",
      "Email and communication service providers.",
      "Analytics and advertising platforms.",
      "Technology and automation providers.",
      "Professional advisors and legal authorities where required.",
    ],
  },
  {
    p: "Such providers may process information only for relevant business, operational, legal or service-related purposes, subject to applicable agreements and laws.",
  },
  {
    p: "We do not authorize service providers to independently use your information for unrelated purposes.",
  },

  { h2: "6. Healthcare Information and Sensitive Data" },
  {
    p: "Our website is intended to collect business enquiries from hospitals, clinics, healthcare professionals and business representatives.",
  },
  { p: "Please do not submit:" },
  {
    ul: [
      "Patient medical records.",
      "Patient names linked to medical conditions.",
      "Diagnoses or treatment information.",
      "Prescription details.",
      "Medical reports or laboratory results.",
      "Other sensitive patient information.",
    ],
  },
  {
    p: "Our marketing enquiry forms are not designed to collect or process patient health information.",
  },
  {
    p: "We do not intentionally send patient health information or other prohibited sensitive information to Google Ads, Meta Pixel or other advertising measurement platforms.",
  },

  { h2: "7. Data Retention" },
  { p: "We retain personal information only for as long as reasonably necessary to:" },
  {
    ul: [
      "Respond to enquiries.",
      "Maintain business communication records.",
      "Provide requested services.",
      "Fulfil contractual obligations.",
      "Maintain accounting and compliance records.",
      "Resolve disputes and protect legitimate business interests.",
    ],
  },
  {
    p: "Information may be deleted, anonymized or securely archived when it is no longer required, subject to applicable legal obligations.",
  },

  { h2: "8. Data Security" },
  {
    p: "We implement reasonable technical and organizational safeguards to protect information against unauthorized access, disclosure, alteration, misuse or destruction.",
  },
  {
    p: "These measures may include access controls, restricted permissions, secure hosting and appropriate internal data handling procedures.",
  },
  {
    p: "However, no internet transmission or electronic storage system can be guaranteed to be completely secure.",
  },

  { h2: "9. Your Privacy Rights" },
  { p: "Depending on your location and applicable laws, you may have rights to:" },
  {
    ul: [
      "Request access to your personal information.",
      "Request correction of inaccurate information.",
      "Request deletion of personal information.",
      "Withdraw consent where processing is based on consent.",
      "Object to or restrict certain processing activities.",
      "Request information about how your data is processed.",
      "Raise a privacy-related complaint with the appropriate authority.",
    ],
  },
  { p: "To exercise applicable rights, contact us using the details provided below." },
  { p: "We will respond in accordance with applicable legal requirements." },

  { h2: "10. International Data Transfers" },
  {
    p: "Quickupp Softech may work with technology providers and business partners located in different countries.",
  },
  { p: "Your information may therefore be processed or stored outside your country of residence." },
  {
    p: "Where required, we take appropriate steps to ensure that such transfers comply with applicable privacy and data protection laws.",
  },

  { h2: "11. Third-Party Websites" },
  { p: "Our website may contain links to third-party websites, platforms or services." },
  {
    p: "We are not responsible for the privacy practices, content or security of external websites.",
  },
  {
    p: "We encourage visitors to review the privacy policies of third-party services before sharing their information.",
  },

  // The supplied document ends mid-sentence here; the rest of this section is still to come.
  { h2: "12. Children's Privacy" },
  { p: "Our website and services are intended for businesses and adults acting" },

  { h2: "Contact Us" },
  { p: "For questions about this Privacy Policy, contact:" },
  { h3: SITE.name },
  {
    ul: [
      `Email: ${SITE.email}`,
      `Website: ${SITE.website}`,
      `Business Address: ${SITE.address}`,
    ],
  },
];

function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      effective="November 25, 2026"
      updated="November 25, 2026"
      blocks={blocks}
    />
  );
}
