import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, type LegalBlock } from "@/components/legal-page";
import { SITE } from "@/lib/site";

const title = "Cookie Policy — Quickupp Softech";
const description =
  "How Quickupp Softech uses cookies, pixels, tags and similar technologies on its website, and the choices you have.";

export const Route = createFileRoute("/cookie-policy")({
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
  component: CookiePolicy,
});

const blocks: LegalBlock[] = [
  { h2: "1. Introduction" },
  {
    p: 'This Cookie Policy explains how Quickupp Softech ("Quickupp", "we", "our", or "us") uses cookies and similar tracking technologies on our website.',
  },
  {
    p: "Our website may use cookies, pixels, tags and other technologies to improve website functionality, understand visitor behaviour, measure advertising performance and enhance user experience.",
  },
  { p: "This policy should be read together with our Privacy Policy." },

  { h2: "2. What Are Cookies?" },
  { p: "Cookies are small text files stored on your device when you visit a website." },
  {
    p: "They help websites remember certain information about your visit, such as preferences, session details and interactions.",
  },
  { p: "We may also use similar technologies, including:" },
  {
    ul: [
      "Tracking pixels.",
      "Browser storage.",
      "Advertising identifiers.",
      "Analytics tags.",
      "Conversion tracking technologies.",
    ],
  },
  { p: "These technologies may be operated by us or third-party service providers." },

  { h2: "3. Types of Cookies We Use" },
  { h3: "A. Strictly Necessary Cookies" },
  { p: "These cookies are essential for the website to function properly." },
  { p: "They may support:" },
  {
    ul: [
      "Website security.",
      "Page navigation.",
      "Session management.",
      "Basic website functionality.",
      "Fraud prevention.",
    ],
  },
  {
    p: "These cookies cannot generally be disabled through our website's cookie preference controls without affecting essential functionality.",
  },
  { h3: "B. Analytics and Performance Cookies" },
  { p: "These cookies help us understand how visitors interact with our website." },
  { p: "We may use Google Analytics 4 to understand:" },
  {
    ul: [
      "Number of website visitors.",
      "Traffic sources.",
      "Pages visited.",
      "Website engagement.",
      "Device and browser information.",
      "Website performance.",
    ],
  },
  { p: "This information helps us improve our website and user experience." },
  { h3: "C. Advertising and Marketing Cookies" },
  {
    p: "We may use advertising technologies to measure marketing performance and understand interactions with our advertisements.",
  },
  { p: "These may include:" },
  { h3: "Google Ads" },
  {
    ul: [
      "Conversion measurement.",
      "Advertising performance tracking.",
      "Campaign attribution.",
      "Advertising effectiveness analysis.",
    ],
  },
  { h3: "Meta Pixel" },
  {
    ul: [
      "Website interaction measurement.",
      "Advertising conversion measurement.",
      "Campaign performance analysis.",
    ],
  },
  {
    p: "These technologies may collect information about website interactions in accordance with the respective platform policies and your consent preferences where required.",
  },
  { h3: "D. Functional Cookies" },
  {
    p: "Functional cookies may remember certain preferences and settings to improve your browsing experience.",
  },
  { p: "Examples may include language preferences and other website settings." },

  { h2: "4. Third-Party Cookies and Technologies" },
  { p: "Our website may use third-party services, including:" },
  {
    ul: [
      "Google Analytics.",
      "Google Ads.",
      "Google Tag Manager.",
      "Meta Pixel.",
      "Website hosting providers.",
      "Other analytics and advertising providers.",
    ],
  },
  {
    p: "These third parties may use cookies or similar technologies according to their own policies.",
  },
  { p: "For additional information, please review:" },
  {
    links: [
      { label: "Google Privacy Policy", href: "https://policies.google.com/privacy" },
      { label: "Google Advertising", href: "https://policies.google.com/technologies/ads" },
      { label: "Meta Privacy Policy", href: "https://www.facebook.com/privacy/policy/" },
      { label: "Meta Business Tools", href: "https://www.facebook.com/legal/technology_terms" },
    ],
  },

  { h2: "5. How We Use Cookies" },
  { p: "We use cookies and similar technologies for purposes such as:" },
  {
    ul: [
      "Ensuring website functionality.",
      "Improving website security.",
      "Understanding visitor engagement.",
      "Analyzing website performance.",
      "Measuring advertising conversions.",
      "Evaluating marketing campaigns.",
      "Remembering user preferences.",
      "Improving website content and navigation.",
    ],
  },
  {
    p: "We do not intentionally use advertising tracking technologies to collect or transmit sensitive patient health information.",
  },

  { h2: "6. Cookie Consent and Your Choices" },
  {
    p: "When you first visit our website, you may be presented with a cookie consent banner.",
  },
  { p: "Depending on your location and applicable laws, you may be able to:" },
  {
    ul: [
      "Accept all cookies.",
      "Reject non-essential cookies.",
      "Customize cookie preferences.",
      "Allow or disable analytics cookies.",
      "Allow or disable advertising cookies.",
    ],
  },
  {
    p: "Strictly necessary cookies may remain active where required for website functionality and security.",
  },
  {
    p: "You may update your preferences at any time through the website's Cookie Settings option, where available.",
  },
  {
    p: "Where consent is required, non-essential tracking technologies should remain disabled until the appropriate consent is obtained.",
  },

  { h2: "7. Managing Cookies Through Your Browser" },
  { p: "Most web browsers allow users to manage cookies through their settings." },
  { p: "You may:" },
  {
    ul: [
      "View stored cookies.",
      "Delete existing cookies.",
      "Block certain cookies.",
      "Restrict third-party cookies.",
      "Configure browser notifications before cookies are stored.",
    ],
  },
  { p: "Please note that disabling certain cookies may affect website functionality." },

  { h2: "8. Advertising Measurement and Consent" },
  {
    p: "We may use Google Ads conversion tracking and Google Analytics to measure campaign effectiveness.",
  },
  {
    p: "Where applicable, we may implement Google Consent Mode to communicate your cookie and advertising consent preferences to Google services.",
  },
  {
    p: "Consent Mode helps Google tags adjust their behaviour based on your consent choices. It does not independently provide a cookie banner or obtain consent on our behalf.",
  },
  {
    p: "We configure advertising and analytics technologies according to applicable consent requirements and platform policies.",
  },

  { h2: "9. Data Retention" },
  {
    p: "Cookies may remain on your device for different periods depending on their purpose.",
  },
  {
    p: "Some cookies expire when you close your browser, while others may remain stored for a specified period.",
  },
  { p: "Third-party cookie retention periods are determined by the respective providers." },

  { h2: "10. International Visitors" },
  {
    p: "Visitors accessing our website from different countries may be subject to different privacy and cookie requirements.",
  },
  {
    p: "We aim to provide appropriate cookie disclosures and consent mechanisms based on applicable laws and geographical requirements.",
  },

  { h2: "11. Updates to This Cookie Policy" },
  {
    p: "We may update this Cookie Policy to reflect changes in our website, technology, analytics tools or applicable legal requirements.",
  },
  { p: "Any changes will be published on this page with an updated Last Updated date." },

  { h2: "12. Contact Us" },
  { p: "For questions about our Cookie Policy or cookie preferences, contact:" },
  { h3: SITE.name },
  {
    ul: [
      `Email: ${SITE.email}`,
      `Website: ${SITE.website}`,
      `Business Address: ${SITE.address}`,
    ],
  },
];

function CookiePolicy() {
  return (
    <LegalPage
      title="Cookie Policy"
      effective="November 25, 2026"
      updated="November 25, 2026"
      blocks={blocks}
    />
  );
}
