import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BarChart3,
  Building2,
  Check,
  HeartPulse,
  LayoutGrid,
  Microscope,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Smile,
  Sparkles,
  UserRoundCheck,
  X,
} from "lucide-react";

import approachImg from "@/assets/approach.jpg.asset.json";
import clientsImg from "@/assets/clients.jpg.asset.json";
import ctaImg from "@/assets/cta.jpg.asset.json";
import faqImg from "@/assets/faq.jpg.asset.json";
import finalImg from "@/assets/final.jpg.asset.json";
import formImg from "@/assets/form.jpg.asset.json";
import heroImg from "@/assets/hero.jpg.asset.json";
import problemImg from "@/assets/problem.jpg.asset.json";
import solAds from "@/assets/sol-ads.jpg.asset.json";
import solBrand from "@/assets/sol-brand.jpg.asset.json";
import solCrm from "@/assets/sol-crm.jpg.asset.json";
import solSeo from "@/assets/sol-seo.jpg.asset.json";
import solSocial from "@/assets/sol-social.jpg.asset.json";
import solWeb from "@/assets/sol-web.jpg.asset.json";
import specDental from "@/assets/spec-dental.jpg.asset.json";
import specDerma from "@/assets/spec-derma.jpg.asset.json";
import specDiag from "@/assets/spec-diag.jpg.asset.json";
import specEye from "@/assets/spec-eye.jpg.asset.json";
import specHospital from "@/assets/spec-hospital.jpg.asset.json";
import specIvf from "@/assets/spec-ivf.jpg.asset.json";
import whyImg from "@/assets/why.jpg.asset.json";
import { AuditForm } from "@/components/audit-form";
import { AuditLink, ctaClass } from "@/components/cta-link";
import { CountUp, Reveal } from "@/components/motion";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const title = "Quickupp Softech — Healthcare Digital Growth Partner for Hospitals & Clinics";
const description =
  "Strategic Google Ads, SEO and digital marketing that help hospitals and clinics attract more qualified patient enquiries. Get your free healthcare growth audit.";

// No og:image: the hero is a project asset with a relative URL, so hosting supplies the preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const trust = [
  { count: 5, suffix: "+", label: "Years of Experience", note: "Healthcare marketing expertise" },
  { count: 100, suffix: "+", label: "Hospitals & Clinics", note: "Trusted healthcare businesses" },
  { count: 360, suffix: "°", label: "Growth Solutions", note: "Marketing, technology & automation" },
  { figure: "ROI", label: "Performance Focused", note: "Measurable marketing performance" },
];

const problems = [
  "Your hospital isn't appearing for important Google searches.",
  "Competitors are getting more visibility in your speciality.",
  "Your Google Ads generate enquiries but lack quality.",
  "Your website isn't converting visitors into appointment requests.",
  "You're unable to identify which marketing channels generate appointments.",
  "Your digital presence doesn't reflect your hospital's actual reputation.",
];

const solutions = [
  {
    title: "Google Ads & Performance Marketing",
    text: "Reach people actively searching for your treatments, specialities and healthcare services.",
    img: solAds.url,
    alt: "Person searching for a nearby hospital on a phone",
    span: "lg:col-span-4",
  },
  {
    title: "SEO & AI Search Optimization",
    text: "Improve your hospital's visibility across Google and emerging AI-powered search platforms.",
    img: solSeo.url,
    alt: "Doctor and analyst reviewing growth charts on a laptop",
    span: "lg:col-span-2",
  },
  {
    title: "Social Media Management",
    text: "Build trust through doctor-led content, educational posts, reels and speciality awareness.",
    img: solSocial.url,
    alt: "Doctor recording an educational video in her clinic",
    span: "lg:col-span-2",
  },
  {
    title: "Website & Landing Page Development",
    text: "Create professional digital experiences that make it easier for patients to explore services and request appointments.",
    img: solWeb.url,
    alt: "Hospital website shown on a laptop and phone",
    span: "lg:col-span-2",
  },
  {
    title: "CRM & Patient Enquiry Tracking",
    text: "Track incoming enquiries, follow-ups, appointment status and marketing performance.",
    img: solCrm.url,
    alt: "Front-desk coordinator handling a patient enquiry call",
    span: "lg:col-span-2",
  },
  {
    title: "Doctor Personal Branding & Reputation Management",
    text: "Strengthen doctors' digital authority and build a credible online presence.",
    img: solBrand.url,
    alt: "Portrait of a senior doctor in a hospital corridor",
    span: "lg:col-span-2",
  },
];

const specialities = [
  { name: "Multi-speciality Hospitals", img: specHospital.url },
  { name: "Dental Clinics", img: specDental.url },
  { name: "Dermatology Clinics", img: specDerma.url },
  { name: "IVF & Fertility Centres", img: specIvf.url },
  { name: "Eye Hospitals", img: specEye.url },
  { name: "Diagnostic Centres", img: specDiag.url },
];

const steps = [
  {
    title: "Research & Healthcare Growth Audit",
    text: "Understand your current digital presence, competitors and growth opportunities.",
  },
  {
    title: "Targeted Patient Acquisition",
    text: "Reach relevant audiences through Google Ads, SEO and local search.",
  },
  {
    title: "Conversion-Focused Landing Pages",
    text: "Make it easier for prospective patients to explore services and contact your hospital.",
  },
  {
    title: "Enquiry Tracking & Follow-ups",
    text: "Track enquiries, follow-ups and appointment status through structured systems.",
  },
  {
    title: "Performance Monitoring & Optimization",
    text: "Review campaign performance and continuously identify improvement opportunities.",
  },
];

const reasons = [
  {
    icon: HeartPulse,
    title: "Healthcare Marketing Experience",
    text: "5+ years of experience in healthcare marketing.",
  },
  {
    icon: ShieldCheck,
    title: "Industry Trust",
    text: "Trusted by 100+ hospitals and clinics.",
  },
  {
    icon: LayoutGrid,
    title: "Integrated Expertise",
    text: "Marketing, technology, websites and automation under one roof.",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Decisions",
    text: "Focus on measurable campaign performance and enquiry tracking.",
  },
  {
    icon: UserRoundCheck,
    title: "Dedicated Account Management",
    text: "Structured communication, reporting and performance reviews.",
  },
  {
    icon: SlidersHorizontal,
    title: "Customized Strategies",
    text: "Solutions aligned with your specialities, business goals and marketing requirements.",
  },
];

const clientTypes = [
  { icon: Building2, name: "Hospital Clients", note: "Multi-speciality & speciality hospitals" },
  { icon: Smile, name: "Dental Clinics", note: "Dental & oral healthcare practices" },
  { icon: Sparkles, name: "Speciality Clinics", note: "Dermatology, IVF & other specialities" },
  { icon: Microscope, name: "Diagnostic Centres", note: "Diagnostics & healthcare services" },
];

const faqs = [
  {
    q: "Do you specialize in healthcare digital marketing?",
    a: "Yes. We have over 5 years of healthcare marketing experience and have worked with 100+ hospitals and clinics.",
  },
  {
    q: "Can you generate patient enquiries through Google Ads?",
    a: "We create targeted Google Ads campaigns to help hospitals and clinics reach people searching for relevant treatments and specialities.",
  },
  {
    q: "Do you work with individual speciality clinics?",
    a: "Yes. We work with dental, dermatology, IVF, eye, orthopaedic and other speciality clinics, along with multi-speciality hospitals.",
  },
  {
    q: "Do you provide website and landing page development?",
    a: "Yes. We develop healthcare websites and campaign-specific landing pages designed to improve the patient enquiry journey.",
  },
  {
    q: "Can you track how many enquiries convert into appointments?",
    a: "Yes. We offer customised enquiry tracking and CRM solutions to help hospitals monitor leads, follow-ups and appointment status.",
  },
  {
    q: "Do you guarantee patient footfall?",
    a: "We focus on building measurable digital marketing strategies and improving enquiry generation. Actual patient appointments depend on several factors, including demand, location, service offering and the hospital's follow-up process.",
  },
];

const shell = "mx-auto max-w-7xl px-5 lg:px-8";

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        {/* 1. Hero */}
        <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
          <img
            src={heroImg.url}
            alt="Team of doctors standing in a modern hospital atrium"
            fetchPriority="high"
            width={1792}
            height={1008}
            className="absolute inset-0 -z-20 size-full object-cover object-center"
          />
          <div className="absolute inset-0 -z-10 bg-ink/65" />
          <div className="absolute inset-0 -z-10 bg-gradient-ink-up" />
          <div className={cn(shell, "hero-spacing")}>
            <div className="mx-auto max-w-5xl text-center">
              <p className="hero-enter eyebrow inline-flex items-center justify-center gap-3 text-mint">
                <span className="h-px w-10 bg-mint" />
                Healthcare Digital Growth Partner
                <span className="h-px w-10 bg-mint" />
              </p>
              <h1
                style={{ animationDelay: "90ms" }}
                className="hero-enter mt-6 font-sans title-hero tracking-[-0.035em]"
              >
                <span className="block font-extrabold">Helping Hospitals &amp; Clinics</span>
                <span className="mt-1 block font-light">
                  Attract More <em className="title-outline not-italic">Qualified</em>
                </span>
                <span className="block font-extrabold">Patient Enquiries.</span>
              </h1>
              <p
                style={{ animationDelay: "180ms" }}
                className="hero-enter mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-foreground/80 sm:text-lg"
              >
                Strategic Google Ads, SEO and digital marketing solutions designed to help
                healthcare businesses improve online visibility, attract relevant patient enquiries
                and grow sustainably.
              </p>
              <div
                style={{ animationDelay: "260ms" }}
                className="hero-enter mt-8 flex flex-col items-center gap-4"
              >
                <AuditLink variant="aqua" className="[&_svg]:rotate-45">
                  Get Your Free Healthcare Growth Audit
                </AuditLink>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-ink-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-mint focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
                >
                  <Phone className="size-4 shrink-0" />
                  Schedule a Strategy Call
                </a>
              </div>
              <p
                style={{ animationDelay: "320ms" }}
                className="hero-enter mx-auto mt-6 max-w-md text-sm text-ink-foreground/65"
              >
                Trusted by hospitals, speciality clinics, diagnostic centres and healthcare
                professionals.
              </p>
              <div
                style={{ animationDelay: "360ms" }}
                className="hero-enter card-lift mt-8 inline-flex items-center gap-3 rounded-2xl bg-background p-3 pr-5 text-left text-foreground shadow-lift sm:absolute sm:bottom-24 sm:right-5 sm:mt-0 lg:right-10"
              >
                <div className="flex -space-x-2" aria-hidden="true">
                  {[solBrand.url, specDerma.url, specDental.url].map((image) => (
                    <img
                      key={image}
                      src={image}
                      alt=""
                      width={40}
                      height={40}
                      className="size-10 rounded-full border-2 border-background object-cover"
                    />
                  ))}
                </div>
                <div>
                  <p className="text-xs font-extrabold text-primary">
                    <CountUp target={100} suffix="+" /> Healthcare Clients
                  </p>
                  <p className="mt-1 text-xs font-semibold text-muted-foreground">
                    <CountUp target={5} suffix="+" /> Years Experience
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Trust bar */}
        <section aria-label="Why hospitals trust us" className={cn(shell, "relative z-10 -mt-20")}>
          <Reveal>
            <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-border bg-card shadow-lift lg:grid-cols-4">
              {trust.map((item, i) => (
                <div
                  key={item.label}
                  className={cn(
                    "border-border px-5 py-4 transition-colors duration-300 hover:bg-mint-soft/45 sm:px-6 sm:py-5",
                    i % 2 === 1 && "border-l",
                    i > 1 && "border-t lg:border-t-0",
                    i === 2 && "lg:border-l",
                  )}
                >
                  <dd className="font-display text-3xl leading-none text-primary sm:text-4xl">
                    {"count" in item && item.count !== undefined ? (
                      <CountUp target={item.count} suffix={item.suffix} />
                    ) : (
                      item.figure
                    )}
                  </dd>
                  <dt className="mt-2 text-sm font-extrabold text-foreground">
                    {item.label}
                  </dt>
                  <p className="mt-0.5 text-xs text-muted-foreground">{item.note}</p>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        {/* 3. Problem */}
        <section className="py-24 lg:py-32">
          <div className={cn(shell, "grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20")}>
            <Reveal>
              <div className="group relative overflow-hidden rounded-[2rem]">
                <img
                  src={problemImg.url}
                  alt="Quiet hospital reception with empty waiting chairs"
                  loading="lazy"
                  width={1104}
                  height={1472}
                  className="img-zoom aspect-[3/4] w-full object-cover group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-ink/90 p-6 text-ink-foreground backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1 sm:inset-x-8 sm:bottom-8">
                  <p className="font-display text-2xl leading-snug">
                    Your hospital deserves a digital growth strategy that works beyond just likes,
                    clicks and impressions.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="eyebrow text-ember">The problem</p>
              <h2 className="mt-4 font-display title-section">
                Getting Website Visitors But Not Enough Patient Enquiries?
              </h2>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                Your hospital may offer excellent medical services, but are the right patients
                discovering you online?
              </p>
              <ul className="mt-8 border-t border-border">
                {problems.map((problem) => (
                  <li
                    key={problem}
                    className="flex items-start gap-4 border-b border-border py-4 text-base font-semibold text-foreground transition-transform duration-200 hover:translate-x-1"
                  >
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ember/15 text-ember">
                      <X className="size-3.5" strokeWidth={3} />
                    </span>
                    {problem}
                  </li>
                ))}
              </ul>
              <AuditLink variant="primary" className="mt-9">
                Let's Identify Your Growth Opportunities
              </AuditLink>
            </Reveal>
          </div>
        </section>

        {/* 4. Solutions */}
        <section id="solutions" className="bg-sand py-24 lg:py-32">
          <div className={shell}>
            <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <div>
                <p className="eyebrow text-primary">Our healthcare marketing solutions</p>
                <h2 className="mt-4 font-display title-section">
                  Everything Your Hospital Needs to Grow Digitally.
                </h2>
              </div>
              <p className="text-lg text-muted-foreground lg:justify-self-end lg:max-w-md">
                An integrated approach to improve visibility, attract relevant enquiries and build
                long-term digital authority.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-6">
              {solutions.map((s, i) => (
                <Reveal key={s.title} delay={i * 60} className={cn("h-full", s.span)}>
                  <article
                    onClick={(e) => e.currentTarget.toggleAttribute("data-open")}
                    className="card-lift group relative isolate flex h-full min-h-56 flex-col justify-end overflow-hidden rounded-3xl p-5 text-ink-foreground max-md:cursor-pointer md:min-h-88 md:p-7"
                  >
                    <img
                      src={s.img}
                      alt={s.alt}
                      loading="lazy"
                      width={1472}
                      height={1104}
                      className="img-zoom absolute inset-0 -z-20 size-full object-cover group-hover:scale-105"
                    />
                    <div className="absolute inset-0 -z-10 bg-gradient-ink-up" />
                    <span className="font-display text-2xl text-mint">0{i + 1}</span>
                    <h3 className="mt-1 text-xl font-extrabold leading-tight">{s.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-foreground/80 max-md:hidden max-md:group-hover:block max-md:group-data-open:block">
                      {s.text}
                    </p>
                  </article>
                </Reveal>
              ))}
              <Reveal delay={240} className="hidden h-full md:col-span-2 md:block lg:col-span-4">
                <Link
                  to="/"
                  hash="audit"
                  className="card-lift group flex h-full min-h-88 flex-col justify-between rounded-3xl bg-primary p-7 text-primary-foreground transition-colors hover:bg-primary/90 lg:p-10"
                >
                  <span className="grid size-14 place-items-center self-end rounded-full bg-mint text-ink transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1">
                    <ArrowUpRight className="size-6" />
                  </span>
                  <span className="max-w-xl font-display title-large">
                    Discuss Your Hospital's Growth Strategy
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 5. Who we work with */}
        <section id="specialities" className="bg-ink py-24 text-ink-foreground lg:py-32">
          <div className={shell}>
            <Reveal className="max-w-3xl">
              <p className="eyebrow text-mint">Who we work with</p>
              <h2 className="mt-4 font-display title-section">
                Specialized Digital Marketing for Healthcare Businesses.
              </h2>
              <p className="mt-5 text-lg text-ink-foreground/70">
                We understand that every healthcare speciality has different patient acquisition
                requirements.
              </p>
            </Reveal>
            <ul className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 lg:pb-10">
              {specialities.map((s, i) => (
                <li key={s.name} className={cn(i % 2 === 1 && "lg:translate-y-10")}>
                  <Reveal delay={i * 55}>
                    <div className="card-lift group relative isolate overflow-hidden rounded-[1.75rem]">
                      <img
                        src={s.img}
                        alt={s.name}
                        loading="lazy"
                        width={1104}
                        height={1472}
                        className="img-zoom aspect-[3/4] w-full object-cover group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-ink-up" />
                      <p className="absolute inset-x-4 bottom-4 text-base font-extrabold leading-tight">
                        {s.name}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal delay={120}>
              <p className="mt-12 border-t border-ink-foreground/15 pt-6 text-sm text-ink-foreground/70">
                Also serving orthopaedic clinics, speciality hospitals and independent healthcare
                professionals.
              </p>
            </Reveal>
          </div>
        </section>

        {/* 6. Approach */}
        <section id="approach" className="py-24 lg:py-32">
          <div className={cn(shell, "grid gap-14 lg:grid-cols-2 lg:gap-20")}>
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow text-primary">Our strategic approach</p>
              <h2 className="mt-4 font-display title-section">
                More Than Advertising. A Complete Patient Acquisition Strategy.
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                We focus on the complete digital journey, from the moment a prospective patient
                searches online to when they enquire about an appointment.
              </p>
              <div className="group mt-9 overflow-hidden rounded-[2rem]">
                <img
                  src={approachImg.url}
                  alt="Marketing consultants and a hospital director in a strategy meeting"
                  loading="lazy"
                  width={1152}
                  height={1440}
                  className="img-zoom aspect-[5/4] w-full object-cover group-hover:scale-[1.04]"
                />
              </div>
            </Reveal>
            <ol className="relative">
              <span className="absolute top-4 bottom-4 left-7 w-px bg-border" aria-hidden="true" />
              {steps.map((step, i) => (
                <li key={step.title} className="relative pb-8 last:pb-0 md:pb-12">
                  <Reveal delay={i * 70} className="group flex gap-6">
                    <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full border border-border bg-card font-display text-2xl text-primary shadow-soft transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:bg-primary group-hover:text-primary-foreground">
                      {i + 1}
                    </span>
                    <div className="pt-2">
                      <h3 className="font-display text-xl leading-tight text-foreground md:text-3xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-md text-base text-muted-foreground">{step.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 7. Why */}
        <section id="why" className="bg-mint-soft py-24 lg:py-32">
          <div className={shell}>
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="eyebrow text-primary">Why {SITE.name}?</p>
              <h2 className="mt-4 font-display title-section">
                A Healthcare Growth Partner That Understands Your Business.
              </h2>
            </Reveal>
            <div className="mt-14 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1fr)]">
              <ul className="space-y-9 lg:text-right">
                {reasons.slice(0, 3).map((r, i) => (
                  <li key={r.title}>
                    <Reveal delay={i * 70}>
                      <r.icon className="size-7 text-primary lg:ml-auto" />
                      <h3 className="mt-3 text-lg font-extrabold text-foreground">{r.title}</h3>
                      <p className="mt-1 text-muted-foreground">{r.text}</p>
                    </Reveal>
                  </li>
                ))}
              </ul>
              <Reveal delay={100}>
                <div className="group mx-auto w-full max-w-sm overflow-hidden rounded-t-full rounded-b-[2rem] shadow-lift">
                  <img
                    src={whyImg.url}
                    alt="Hospital administrator shaking hands with a marketing consultant"
                    loading="lazy"
                    width={1152}
                    height={1440}
                    className="img-zoom aspect-[4/5] w-full object-cover group-hover:scale-[1.04]"
                  />
                </div>
              </Reveal>
              <ul className="space-y-9">
                {reasons.slice(3).map((r, i) => (
                  <li key={r.title}>
                    <Reveal delay={i * 70}>
                      <r.icon className="size-7 text-primary" />
                      <h3 className="mt-3 text-lg font-extrabold text-foreground">{r.title}</h3>
                      <p className="mt-1 text-muted-foreground">{r.text}</p>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 8. Clients */}
        <section className="py-24 lg:py-32">
          <div className={shell}>
            <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <div>
                <p className="eyebrow text-primary">Our clients</p>
                <h2 className="mt-4 font-display title-section">
                  Trusted by Healthcare Businesses. Driven by Growth.
                </h2>
              </div>
              <p className="text-lg text-muted-foreground">
                We partner with hospitals, speciality clinics and healthcare professionals to
                strengthen their digital presence and build sustainable patient acquisition
                systems.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <div className="group relative isolate mt-12 overflow-hidden rounded-[2rem] text-ink-foreground">
                <img
                  src={clientsImg.url}
                  alt="Doctors and nurses walking through a bright hospital corridor"
                  loading="lazy"
                  width={1904}
                  height={816}
                  className="img-zoom aspect-[4/5] w-full object-cover group-hover:scale-[1.03] sm:aspect-[21/9]"
                />
                <div className="absolute inset-0 bg-gradient-ink-up" />
                <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-end gap-x-6 gap-y-2 sm:inset-x-10 sm:bottom-10">
                  <p className="font-display text-8xl leading-[0.85] text-mint sm:text-9xl">
                    <CountUp target={100} suffix="+" />
                  </p>
                  <div className="pb-1">
                    <p className="text-xl font-extrabold">Hospitals &amp; Clinics</p>
                    <p className="text-sm text-ink-foreground/80">
                      Trusted healthcare businesses we've partnered with.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {clientTypes.map((c, i) => (
                <li key={c.name}>
                  <Reveal delay={i * 60} className="h-full">
                    <div className="card-lift h-full rounded-3xl border border-border bg-card p-7">
                      <span className="grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground">
                        <c.icon className="size-6" />
                      </span>
                      <h3 className="mt-5 text-lg font-extrabold text-foreground">{c.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{c.note}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-border pt-8 xl:flex-row xl:items-center">
              <p className="font-display text-3xl leading-tight text-foreground">
                Want to be our next healthcare growth partner?
              </p>
              <AuditLink variant="primary" className="shrink-0">
                Get Your Free Healthcare Growth Audit
              </AuditLink>
            </Reveal>
          </div>
        </section>

        {/* 9. Lead generation CTA */}
        <section className="relative isolate overflow-hidden bg-ink py-24 text-ink-foreground lg:py-32">
          <img
            src={ctaImg.url}
            alt="Doctor looking out over the city from a hospital window"
            loading="lazy"
            width={1792}
            height={1008}
            className="absolute inset-0 -z-20 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-ink/65" />
          <div className={cn(shell, "grid items-center gap-10 lg:grid-cols-2 lg:gap-16")}>
            <Reveal>
              <h2 className="font-display title-large">
                Ready to Grow Your Hospital or Clinic?
              </h2>
              <p className="mt-6 max-w-lg text-lg text-ink-foreground/80">
                Let's identify what's limiting your digital growth and build a strategy to attract
                more relevant patient enquiries.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <div className="card-lift rounded-[2rem] border border-ink-foreground/20 bg-ink-foreground/10 p-8 backdrop-blur-md sm:p-10">
                <h3 className="font-display text-3xl leading-tight sm:text-4xl">
                  Get Your Free Healthcare Growth Audit
                </h3>
                <p className="mt-4 text-ink-foreground/80">
                  Discover opportunities across Google Ads, SEO, website performance and your
                  patient enquiry journey.
                </p>
                <AuditLink className="mt-7">Request Your Free Audit</AuditLink>
                <p className="mt-5 text-sm text-ink-foreground/70">
                  No-obligation consultation • Personalized growth recommendations
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 10. Lead form */}
        <section id="audit" className="bg-sand py-24 lg:py-32">
          <div className={cn(shell, "grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16")}>
            <Reveal>
              <p className="eyebrow text-ember">Free growth audit</p>
              <h2 className="mt-4 font-display title-section">
                Request Your Free Healthcare Growth Audit
              </h2>
              <p className="mt-5 text-lg font-semibold text-foreground/80">
                Tell us a little about your healthcare business. Our team will connect with you to
                understand your requirements.
              </p>
              <div className="group mt-9 hidden overflow-hidden rounded-[2rem] lg:block">
                <img
                  src={formImg.url}
                  alt="Smiling doctor holding a tablet in a bright clinic"
                  loading="lazy"
                  width={1104}
                  height={1472}
                  className="img-zoom aspect-[4/5] w-full object-cover object-top group-hover:scale-[1.04]"
                />
              </div>
            </Reveal>
            <Reveal delay={100} className="lg:mt-16">
              <AuditForm />
            </Reveal>
          </div>
        </section>

        {/* 11. FAQs */}
        <section id="faqs" className="py-24 lg:py-32">
          <div className={cn(shell, "grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20")}>
            <Reveal>
              <p className="eyebrow text-primary">FAQs</p>
              <h2 className="mt-4 font-display title-section">
                Frequently Asked Questions
              </h2>
              <div className="group mt-9 max-w-sm overflow-hidden rounded-[2rem]">
                <img
                  src={faqImg.url}
                  alt="Stethoscope, laptop and notebook on a doctor's desk"
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="img-zoom aspect-square w-full object-cover group-hover:scale-[1.04]"
                />
              </div>
            </Reveal>
            <Reveal delay={100}>
              <Accordion type="single" collapsible defaultValue="faq-0" className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`} className="border-border">
                  <AccordionTrigger className="gap-4 py-4 text-left font-display text-lg leading-snug hover:no-underline md:gap-6 md:py-6 md:text-3xl">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-5 text-sm leading-relaxed text-muted-foreground md:pb-7 md:text-base">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* 12. Final CTA */}
        <section className="relative isolate overflow-hidden bg-ink py-28 text-center text-ink-foreground lg:py-40">
          <img
            src={finalImg.url}
            alt="Modern hospital building glowing at dusk"
            loading="lazy"
            width={1792}
            height={1008}
            className="absolute inset-0 -z-20 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-ink/70" />
          <Reveal className={cn(shell, "flex flex-col items-center")}>
            <h2 className="max-w-4xl font-display title-large">
              Your Next Stage of Healthcare Growth Starts Here.
            </h2>
            <p className="mt-6 max-w-xl text-lg text-ink-foreground/80">
              Partner with {SITE.name} for strategic healthcare marketing, technology and
              measurable growth.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              {["5+ Years Healthcare Marketing Experience", "100+ Hospitals & Clinics Trusted"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/25 bg-ink-foreground/10 px-5 py-2.5 text-sm font-bold backdrop-blur-sm"
                  >
                    <Check className="size-4 text-mint" />
                    {chip}
                  </span>
                ),
              )}
            </div>
            <a href={SITE.phoneHref} className={ctaClass("ember", "mt-10 px-8 py-4 text-base")}>
              <Phone className="size-4 shrink-0" />
              Talk to Our Healthcare Growth Team
            </a>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
