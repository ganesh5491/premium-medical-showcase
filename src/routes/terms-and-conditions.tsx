import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, type LegalBlock } from "@/components/legal-page";
import { SITE } from "@/lib/site";

const title = "Terms and Conditions — Quickupp Softech";
const description =
  "The terms that govern your access to and use of the Quickupp Softech website, landing pages, enquiry forms and related online services.";

export const Route = createFileRoute("/terms-and-conditions")({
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
  component: Terms,
});

const blocks: LegalBlock[] = [
  { h2: "1. Introduction" },
  { p: "Welcome to Quickupp Softech." },
  {
    p: "These Terms and Conditions govern your access to and use of our website, landing pages, enquiry forms and related online services.",
  },
  {
    p: "By accessing our website or submitting an enquiry, you agree to these Terms and Conditions.",
  },
  { p: "If you do not agree with these terms, please discontinue using our website." },

  { h2: "2. About Quickupp Softech" },
  {
    p: "Quickupp Softech provides digital marketing, technology and business growth services, including:",
  },
  {
    ul: [
      "Google Ads and performance marketing.",
      "Meta Ads and social media advertising.",
      "Search Engine Optimization (SEO).",
      "Local SEO and Google Business Profile optimization.",
      "AI Search Optimization (AEO/GEO).",
      "Social Media Management.",
      "Website and landing page development.",
      "Healthcare marketing solutions.",
      "CRM and enquiry tracking automation.",
      "Online Reputation Management.",
      "Doctor personal branding.",
    ],
  },
  {
    p: "Our services are designed to support businesses, hospitals, clinics and healthcare professionals in strengthening their digital presence and marketing performance.",
  },

  { h2: "3. Website Usage" },
  { p: "You agree to use this website only for lawful purposes." },
  { p: "You must not:" },
  {
    ul: [
      "Submit false, misleading or inaccurate information.",
      "Use the website for fraudulent or unauthorized activities.",
      "Attempt to gain unauthorized access to our systems.",
      "Disrupt website functionality or security.",
      "Upload malicious code or harmful material.",
      "Misuse enquiry forms or communication channels.",
      "Use our website in violation of applicable laws.",
    ],
  },
  {
    p: "We reserve the right to restrict access to individuals engaging in prohibited activities.",
  },

  { h2: "4. Enquiries and Consultations" },
  { p: "When submitting an enquiry through our website, you agree that:" },
  {
    ul: [
      "The information provided is accurate and complete.",
      "You are authorized to submit the information.",
      "You are contacting us for a genuine business enquiry.",
      "You may be contacted regarding your requested services.",
    ],
  },
  {
    p: "Submitting an enquiry does not create a contractual relationship or guarantee acceptance of a project.",
  },
  {
    p: "Any service engagement will be governed by a separate quotation, proposal, service agreement or mutually accepted commercial arrangement.",
  },

  { h2: "5. Marketing Services and Performance Disclaimer" },
  {
    p: "Quickupp Softech provides marketing strategy, advertising management, optimization and technology services.",
  },
  {
    p: "We use reasonable professional efforts to improve campaign performance and support business growth.",
  },
  { p: "However, we do not guarantee:" },
  {
    ul: [
      "A specific number of leads or enquiries.",
      "Guaranteed patient appointments or hospital footfall.",
      "Specific revenue or business growth.",
      "Guaranteed Google search rankings.",
      "Guaranteed advertising results.",
      "Guaranteed return on advertising investment.",
      "Approval or uninterrupted delivery of advertisements.",
    ],
  },
  {
    p: "Marketing results depend on several factors, including competition, location, advertising budgets, market demand, website performance, service quality and the client's internal sales or enquiry follow-up processes.",
  },

  { h2: "6. Advertising Platform Policies" },
  { p: "Our advertising-related services may involve third-party platforms, including:" },
  {
    ul: [
      "Google Ads.",
      "Google Analytics.",
      "Meta Ads (Facebook and Instagram).",
      "Other digital advertising and analytics platforms.",
    ],
  },
  {
    p: "All campaigns are subject to the applicable policies, review processes and terms of the relevant advertising platforms.",
  },
  { p: "We do not control third-party platform decisions, including:" },
  {
    ul: [
      "Advertisement approvals or rejections.",
      "Account suspensions or restrictions.",
      "Changes to advertising algorithms.",
      "Advertising costs or bidding competition.",
      "Changes to platform policies.",
      "Changes to targeting and measurement capabilities.",
    ],
  },
  {
    p: "Clients are responsible for providing accurate business information and obtaining any necessary licenses, registrations, certifications or approvals for the products and services they advertise.",
  },

  { h2: "7. Healthcare Advertising Disclaimer" },
  { p: "Healthcare advertising requires additional care and compliance." },
  {
    p: "Hospitals, clinics and healthcare professionals are responsible for ensuring that their advertisements, promotional content, medical claims and website information comply with applicable healthcare laws, medical professional ethics and advertising regulations.",
  },
  {
    p: "Quickupp Softech does not provide medical advice or independently certify medical claims.",
  },
  { p: "Clients must ensure that:" },
  {
    ul: [
      "Medical claims are accurate and substantiated.",
      "Treatment information is not misleading.",
      "Medical qualifications and credentials are represented accurately.",
      "Patient testimonials, images and videos are used only with appropriate permissions.",
      "Patient information remains confidential.",
      "Advertising materials receive appropriate clinical or compliance approval.",
      "Advertisements comply with applicable Google, Meta and local healthcare advertising requirements.",
    ],
  },
  {
    p: "We reserve the right to reject or request modifications to content that may violate applicable laws or advertising policies.",
  },

  { h2: "8. Intellectual Property" },
  {
    p: "All website content, including text, graphics, logos, designs, branding, layouts and other materials, is owned by or licensed to Quickupp Softech unless otherwise stated.",
  },
  {
    p: "You may not reproduce, distribute, modify, republish or commercially exploit our website content without prior written permission.",
  },
  {
    p: "Client-owned materials remain the property of their respective owners, subject to the terms of the applicable service agreement.",
  },

  { h2: "9. Third-Party Services" },
  {
    p: "Our website and services may integrate with external platforms and technology providers.",
  },
  {
    p: "These services may include advertising networks, analytics tools, hosting providers, CRM systems and communication platforms.",
  },
  { p: "Their services are governed by their respective terms and policies." },
  {
    p: "Quickupp Softech is not responsible for independent third-party outages, changes, service interruptions or decisions.",
  },

  { h2: "10. Limitation of Liability" },
  {
    p: "To the maximum extent permitted by applicable law, Quickupp Softech shall not be liable for indirect, incidental, special or consequential damages arising from the use of our website or reliance on general website information.",
  },
  {
    p: "We do not warrant that the website will always be available, uninterrupted, error-free or free from technical vulnerabilities.",
  },
  {
    p: "Nothing in these terms excludes liability that cannot legally be excluded under applicable law.",
  },

  { h2: "11. Indemnification" },
  {
    p: "You agree to indemnify and hold Quickupp Softech, its directors, employees and representatives harmless from claims, losses or liabilities arising from:",
  },
  {
    ul: [
      "Your misuse of the website.",
      "Your violation of these Terms and Conditions.",
      "Inaccurate or unauthorized information submitted by you.",
      "Your violation of applicable laws.",
      "Your unauthorized use of intellectual property or third-party materials.",
    ],
  },
  { p: "This provision applies to the extent permitted by applicable law." },

  { h2: "12. Privacy" },
  {
    p: "Your use of this website is also governed by our Privacy Policy and Cookie Policy.",
  },
  {
    p: "Please review these documents to understand how we collect, use and protect information.",
  },

  { h2: "13. Modifications to These Terms" },
  { p: "We reserve the right to modify or update these Terms and Conditions at any time." },
  { p: "Updated terms will be published on this page with a revised Last Updated date." },
  {
    p: "Your continued use of the website after publication of updates constitutes acceptance of the revised terms, to the extent permitted by applicable law.",
  },

  { h2: "14. Governing Law and Jurisdiction" },
  {
    p: "These Terms and Conditions shall be governed by the laws applicable to the legal entity operating this website, subject to mandatory consumer protection and other applicable legal requirements.",
  },
  { ul: ["Contracting Entity: Quickupp Softech Pvt Ltd", "Jurisdiction: Pune, Maharashtra"] },

  { h2: "15. Contact Information" },
  { p: "For questions regarding these Terms and Conditions, contact:" },
  { h3: SITE.name },
  {
    ul: [
      `Email: ${SITE.email}`,
      `Website: ${SITE.website}`,
      `Contact: ${SITE.phoneDisplay}`,
      `Business Address: ${SITE.address}`,
    ],
  },
];

function Terms() {
  return (
    <LegalPage
      title="Terms and Conditions"
      effective="November 25, 2026"
      updated="November 25, 2026"
      blocks={blocks}
    />
  );
}
