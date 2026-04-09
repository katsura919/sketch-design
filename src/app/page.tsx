"use client";

import { useState } from "react";

const wobbly = "255px 15px 225px 15px / 15px 225px 15px 255px";
const wobblyMd = "30px 5px 20px 10px / 5px 20px 10px 30px";
const wobblyBtn = "120px 8px 80px 8px / 8px 80px 8px 120px";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
];

const proofStats = ["100+ videos delivered", "5 years in dev", "Remote worldwide"];

const values = [
  {
    title: "Speed",
    desc: "Fast turnarounds, clean systems, and zero fluff between idea and launch.",
    rotate: "-rotate-1",
  },
  {
    title: "Authenticity",
    desc: "Creator-first storytelling that feels native to the platform, not overproduced.",
    rotate: "rotate-1",
  },
  {
    title: "Measurable Growth",
    desc: "Everything is built to improve CTR, conversions, and launch velocity.",
    rotate: "-rotate-1",
  },
];

const services = [
  {
    title: "UGC Video Packages",
    desc: "End-to-end creative built for ad performance and social momentum.",
    bullets: [
      "Concepts and scripting",
      "Filming, editing, and hooks",
      "Captions and cut variants",
    ],
    decoration: "tape",
    accent: "#ff4d4d",
    rotate: "-rotate-1",
  },
  {
    title: "Web Development",
    desc: "Modern web builds that launch quickly and convert cleanly.",
    bullets: [
      "Landing pages and full websites",
      "Performance optimization",
      "SEO-ready structure",
    ],
    decoration: "tack",
    accent: "#2d5da1",
    rotate: "rotate-1",
  },
  {
    title: "Optional Add-ons",
    desc: "Layer strategy and experimentation on top of execution.",
    bullets: ["Creative strategy", "A/B testing", "Content repurposing"],
    decoration: "tape",
    accent: "#2d2d2d",
    rotate: "-rotate-1",
  },
] as const;

const pricing = [
  {
    tier: "Starter UGC",
    subtitle: "3 videos / month",
    details: ["Best for early ad testing", "Monthly creative refresh", "Quick review cycles"],
    featured: false,
    rotate: "-rotate-1",
  },
  {
    tier: "Growth UGC",
    subtitle: "8 videos / month",
    details: ["High-volume content pipeline", "Hook and angle variants", "Built for scale and testing"],
    featured: true,
    rotate: "rotate-1",
  },
  {
    tier: "Web Dev Sprint",
    subtitle: "Single-page or multi-page site",
    details: ["Fast scope and build plan", "Conversion-first UX", "Launch support included"],
    featured: false,
    rotate: "-rotate-1",
  },
] as const;

const testimonials = [
  {
    quote:
      "Abie's UGC pack outperformed our old ads in two weeks and gave us a reusable creative system.",
    name: "Nina Park",
    role: "Founder, Orbit Snacks",
    outcome: "+28% CTR",
    brand: "ORBIT",
    rotate: "-rotate-1",
    accent: "#ff4d4d",
  },
  {
    quote:
      "Our launch site was shipped in 10 days, and the messaging finally matched our brand personality.",
    name: "David Kerr",
    role: "Co-founder, Signal Labs",
    outcome: "Launch in 10 days",
    brand: "SIGNAL",
    rotate: "rotate-1",
    accent: "#2d5da1",
  },
  {
    quote:
      "Working with one partner for both video and web removed so much coordination overhead for our team.",
    name: "Maya Rivera",
    role: "Growth Lead, Northline",
    outcome: "Faster campaign cycles",
    brand: "NORTHLINE",
    rotate: "-rotate-1",
    accent: "#2d2d2d",
  },
] as const;

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50 border-b-[3px] border-[#2d2d2d] bg-[#fdfbf7]"
      style={{ boxShadow: "0 4px 0 0 #2d2d2d" }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#" className="group flex items-center gap-3">
          <span
            className="inline-flex h-10 w-10 items-center justify-center border-[3px] border-[#2d2d2d] bg-[#ff4d4d] font-heading text-lg font-bold text-white"
            style={{ borderRadius: wobblyMd, boxShadow: "3px 3px 0 #2d2d2d" }}
          >
            AM
          </span>
          <span className="font-heading text-xl font-bold leading-tight text-[#2d2d2d]">
            Abie Maxey
            <span className="block text-base text-[#2d5da1]">UGC + Web Developer</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 font-body text-[#2d2d2d] md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="relative pb-1 transition-colors duration-100 hover:text-[#ff4d4d] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:border-b-2 after:border-dashed after:border-[#2d2d2d]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden items-center border-[3px] border-[#2d2d2d] bg-white px-5 py-2 font-body font-bold text-[#2d2d2d] transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#ff4d4d] hover:text-white md:inline-flex"
          style={{ borderRadius: wobblyBtn, boxShadow: "4px 4px 0 #2d2d2d" }}
        >
          Book a Free Consult
        </a>

        <button
          className="border-[3px] border-[#2d2d2d] bg-white p-2 md:hidden"
          style={{ borderRadius: wobblyMd, boxShadow: "3px 3px 0 #2d2d2d" }}
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span className="mb-1 block h-0.5 w-5 bg-[#2d2d2d]" />
          <span className="mb-1 block h-0.5 w-5 bg-[#2d2d2d]" />
          <span className="block h-0.5 w-4 bg-[#2d2d2d]" />
        </button>
      </div>

      {open && (
        <div className="flex flex-col gap-4 border-t-[3px] border-dashed border-[#2d2d2d] bg-[#fdfbf7] px-6 py-4 font-body md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-[#2d2d2d] transition-colors hover:text-[#ff4d4d]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center border-[3px] border-[#2d2d2d] bg-white px-5 py-2 font-body font-bold text-[#2d2d2d]"
            style={{ borderRadius: wobblyBtn, boxShadow: "4px 4px 0 #2d2d2d" }}
          >
            Book a Free Consult
          </a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20 md:grid md:grid-cols-2 md:items-center md:gap-12">
      <div className="relative">
        <span
          className="mb-4 inline-block -rotate-1 border-[2px] border-[#2d2d2d] bg-[#fff9c4] px-3 py-1 font-body text-sm"
          style={{
            borderRadius: "4px 12px 4px 12px / 12px 4px 12px 4px",
            boxShadow: "3px 3px 0 #2d2d2d",
          }}
        >
          Creator energy + engineer execution
        </span>

        <h1 className="mb-4 font-heading text-5xl font-bold leading-tight text-[#2d2d2d] md:text-6xl">
          UGC Videos + Web Development for Brands That Move
        </h1>

        <p className="mb-8 font-body text-lg leading-relaxed text-[#2d2d2d]/80 md:text-xl">
          Digital nomad and software engineer helping brands grow with
          high-converting UGC and modern web builds.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center border-[3px] border-[#2d2d2d] bg-[#ff4d4d] px-7 py-3 font-body text-lg font-bold text-white transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#2d2d2d] md:text-xl"
            style={{ borderRadius: wobblyBtn, boxShadow: "4px 4px 0 #2d2d2d" }}
          >
            Book a Free Consult
          </a>
          <a
            href="#services"
            className="inline-flex min-h-12 items-center border-[3px] border-[#2d2d2d] bg-[#e5e0d8] px-7 py-3 font-body text-lg font-bold text-[#2d2d2d] transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#2d5da1] hover:text-white md:text-xl"
            style={{ borderRadius: wobblyBtn, boxShadow: "4px 4px 0 #2d2d2d" }}
          >
            View Work
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {proofStats.map((stat, index) => (
            <div
              key={stat}
              className="border-[3px] border-[#2d2d2d] bg-white px-3 py-3 font-body text-sm font-bold text-[#2d2d2d]"
              style={{
                borderRadius: wobblyMd,
                boxShadow: "3px 3px 0 #2d2d2d",
                transform: index % 2 === 0 ? "rotate(-1deg)" : "rotate(1deg)",
              }}
            >
              {stat}
            </div>
          ))}
        </div>

        <div className="absolute -right-8 top-16 hidden opacity-60 md:block">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <path
              d="M5 10 Q30 5 50 40"
              stroke="#2d2d2d"
              strokeWidth="2.5"
              strokeDasharray="5 3"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M46 37 L55 44 L44 46"
              stroke="#2d2d2d"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>
      </div>

      <div className="relative mt-12 hidden items-center justify-center md:flex md:mt-0">
        <div
          className="absolute -right-6 -top-6 h-16 w-16 border-[3px] border-[#2d2d2d] bg-[#fff9c4] bounce-slow"
          style={{ borderRadius: "50%", boxShadow: "4px 4px 0 #2d2d2d" }}
        />

        <div
          className="relative w-full max-w-sm rotate-1 border-[3px] border-[#2d2d2d] bg-white p-6"
          style={{ borderRadius: wobbly, boxShadow: "8px 8px 0 #2d2d2d" }}
        >
          <div
            className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 -rotate-1 border-[2px] border-[#2d2d2d] bg-[#e5e0d8]/80"
            style={{ borderRadius: "3px" }}
          />

          <div className="space-y-4">
            <div className="border-[2px] border-[#2d2d2d] bg-[#fff9c4] p-3" style={{ borderRadius: wobblyMd }}>
              <p className="font-heading text-lg font-bold text-[#2d2d2d]">Travel Frame</p>
              <p className="font-body text-sm text-[#2d2d2d]/70">UGC clip preview from a creator shoot.</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div
                className="h-24 border-[2px] border-[#2d2d2d] bg-[#e5e0d8]"
                style={{ borderRadius: wobblyMd, boxShadow: "3px 3px 0 #2d2d2d" }}
              />
              <div
                className="h-24 border-[2px] border-[#2d2d2d] bg-[#dbe7f9]"
                style={{ borderRadius: wobblyMd, boxShadow: "3px 3px 0 #2d2d2d" }}
              />
            </div>

            <div className="border-[2px] border-[#2d2d2d] bg-white p-3" style={{ borderRadius: wobblyMd }}>
              <p className="font-heading text-base font-bold text-[#2d2d2d]">Website Preview</p>
              <div className="mt-2 space-y-2">
                <div className="h-2 w-4/5 bg-[#e5e0d8]" />
                <div className="h-2 w-3/5 bg-[#e5e0d8]" />
                <div className="h-2 w-2/5 bg-[#ff4d4d]" />
              </div>
            </div>
          </div>

          <svg className="absolute -bottom-2 -left-2 opacity-40" width="20" height="20" viewBox="0 0 20 20">
            <path d="M2 18 L2 2 L18 2" stroke="#2d2d2d" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
          <svg className="absolute -right-2 -top-2 opacity-40" width="20" height="20" viewBox="0 0 20 20">
            <path d="M18 2 L18 18 L2 18" stroke="#2d2d2d" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px-6 py-20">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-center">
        <div>
          <span
            className="mb-4 inline-block rotate-1 border-[2px] border-[#2d2d2d] bg-[#fff9c4] px-4 py-1 font-body text-sm"
            style={{
              borderRadius: "4px 12px 4px 12px / 12px 4px 12px 4px",
              boxShadow: "3px 3px 0 #2d2d2d",
            }}
          >
            About Abie
          </span>

          <h2 className="font-heading text-4xl font-bold text-[#2d2d2d] md:text-5xl">
            Software engineer meets creator operator
          </h2>

          <p className="mt-4 font-body text-lg leading-relaxed text-[#2d2d2d]/80">
            Abie blends engineering rigor with creator instincts, helping brands produce UGC that converts and
            websites that support growth. The workflow is practical, fast, and grounded in outcomes.
          </p>

          <p className="mt-4 font-body text-lg leading-relaxed text-[#2d2d2d]/80">
            Currently based in [city], traveling worldwide.
          </p>

          <div className="mt-6 grid gap-4">
            {values.map((value) => (
              <div
                key={value.title}
                className={`border-[3px] border-[#2d2d2d] bg-white p-4 ${value.rotate}`}
                style={{ borderRadius: wobblyMd, boxShadow: "4px 4px 0 #2d2d2d" }}
              >
                <p className="font-heading text-xl font-bold text-[#2d2d2d]">{value.title}</p>
                <p className="font-body text-[#2d2d2d]/75">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="relative border-[3px] border-[#2d2d2d] bg-white p-6"
          style={{ borderRadius: wobbly, boxShadow: "8px 8px 0 #2d2d2d" }}
        >
          <div
            className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rotate-1 border-[2px] border-[#2d2d2d] bg-[#e5e0d8]/80"
            style={{ borderRadius: "3px" }}
          />

          <h3 className="font-heading text-2xl font-bold text-[#2d2d2d]">Travel + Build Collage</h3>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div
              className="h-24 -rotate-1 border-[2px] border-[#2d2d2d] bg-[#fff9c4]"
              style={{ borderRadius: wobblyMd, boxShadow: "3px 3px 0 #2d2d2d" }}
            >
              <p className="p-3 font-body text-sm text-[#2d2d2d]">Airport voiceovers</p>
            </div>
            <div
              className="h-24 rotate-1 border-[2px] border-[#2d2d2d] bg-[#dbe7f9]"
              style={{ borderRadius: wobblyMd, boxShadow: "3px 3px 0 #2d2d2d" }}
            >
              <p className="p-3 font-body text-sm text-[#2d2d2d]">Cafe code sessions</p>
            </div>
            <div
              className="h-24 rotate-1 border-[2px] border-[#2d2d2d] bg-[#f8ddd7]"
              style={{ borderRadius: wobblyMd, boxShadow: "3px 3px 0 #2d2d2d" }}
            >
              <p className="p-3 font-body text-sm text-[#2d2d2d]">Behind-the-scenes filming</p>
            </div>
            <div
              className="h-24 -rotate-1 border-[2px] border-[#2d2d2d] bg-[#e5e0d8]"
              style={{ borderRadius: wobblyMd, boxShadow: "3px 3px 0 #2d2d2d" }}
            >
              <p className="p-3 font-body text-sm text-[#2d2d2d]">Launch checklists</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <span
            className="mb-4 inline-block -rotate-1 border-[2px] border-[#2d2d2d] bg-[#fff9c4] px-4 py-1 font-body text-sm"
            style={{
              borderRadius: "4px 12px 4px 12px / 12px 4px 12px 4px",
              boxShadow: "3px 3px 0 #2d2d2d",
            }}
          >
            Services
          </span>
          <h2 className="font-heading text-4xl font-bold text-[#2d2d2d] md:text-5xl">
            Creator-first execution with engineering precision
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-body text-lg text-[#2d2d2d]/70">
            Choose focused support for UGC, web development, or a combined package tailored to your growth stage.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className={`relative border-[3px] border-[#2d2d2d] bg-white p-6 ${service.rotate} transition-transform duration-100 hover:rotate-0`}
              style={{ borderRadius: wobbly, boxShadow: "5px 5px 0 #2d2d2d" }}
            >
              {service.decoration === "tape" && (
                <div
                  className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-1 border-[2px] border-[#2d2d2d] bg-[#e5e0d8]/80"
                  style={{ borderRadius: "2px" }}
                />
              )}

              {service.decoration === "tack" && (
                <div
                  className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 border-[2px] border-[#2d2d2d]"
                  style={{ background: service.accent, borderRadius: "50%", boxShadow: "2px 2px 0 #2d2d2d" }}
                />
              )}

              <h3 className="font-heading text-2xl font-bold text-[#2d2d2d]">{service.title}</h3>
              <p className="mt-2 font-body text-[#2d2d2d]/75">{service.desc}</p>

              <ul className="mt-4 space-y-2 font-body text-sm text-[#2d2d2d]">
                {service.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-2.5 w-2.5 border-2 border-[#2d2d2d]" style={{ background: service.accent }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="bg-[#2d2d2d] px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <h2 className="font-heading text-4xl font-bold text-[#fdfbf7] md:text-5xl">
            Pricing built for momentum
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-body text-lg text-[#e5e0d8]/80">
            All packages include a discovery call and revision rounds.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {pricing.map((plan) => (
            <article
              key={plan.tier}
              className={`relative border-[3px] border-[#2d2d2d] bg-[#fdfbf7] p-6 ${plan.rotate} ${plan.featured ? "md:scale-105" : ""}`}
              style={{ borderRadius: wobbly, boxShadow: plan.featured ? "8px 8px 0 #ff4d4d" : "6px 6px 0 #e5e0d8" }}
            >
              {plan.featured && (
                <div className="pointer-events-none absolute -right-6 -top-6 hidden h-20 w-20 rounded-full border-2 border-dashed border-[#ff4d4d] md:block" />
              )}

              <p className="font-heading text-2xl font-bold text-[#2d2d2d]">{plan.tier}</p>
              <p className="mt-1 font-body text-sm font-bold text-[#2d5da1]">{plan.subtitle}</p>

              <ul className="mt-4 space-y-2 font-body text-sm text-[#2d2d2d]/85">
                {plan.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-2.5 w-2.5 border-2 border-[#2d2d2d] bg-[#fff9c4]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center border-[3px] border-[#2d2d2d] bg-[#ff4d4d] px-7 py-3 font-body text-lg font-bold text-white transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#2d5da1]"
            style={{ borderRadius: wobblyBtn, boxShadow: "4px 4px 0 #fdfbf7" }}
          >
            Request Custom Quote
          </a>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <span
            className="mb-4 inline-block rotate-1 border-[2px] border-[#2d2d2d] bg-[#fff9c4] px-4 py-1 font-body text-sm"
            style={{
              borderRadius: "4px 12px 4px 12px / 12px 4px 12px 4px",
              boxShadow: "3px 3px 0 #2d2d2d",
            }}
          >
            Testimonials
          </span>
          <h2 className="font-heading text-4xl font-bold text-[#2d2d2d] md:text-5xl">
            Results from brand teams and founders
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className={`relative border-[3px] border-[#2d2d2d] bg-white p-6 ${item.rotate} transition-transform duration-100 hover:rotate-0`}
              style={{ borderRadius: wobbly, boxShadow: "6px 6px 0 #2d2d2d" }}
            >
              <div
                className="absolute -bottom-4 left-8 h-0 w-0"
                style={{
                  borderLeft: "12px solid transparent",
                  borderRight: "4px solid transparent",
                  borderTop: "16px solid #2d2d2d",
                }}
              />
              <div
                className="absolute -bottom-[14px] left-[9px] h-0 w-0"
                style={{
                  borderLeft: "10px solid transparent",
                  borderRight: "3px solid transparent",
                  borderTop: "14px solid white",
                }}
              />

              <p className="mb-4 font-body italic leading-relaxed text-[#2d2d2d]">"{item.quote}"</p>

              <div className="mb-4 border-2 border-dashed border-[#2d2d2d] bg-[#fdfbf7] px-3 py-2 font-body text-sm font-bold text-[#2d5da1]">
                Outcome: {item.outcome}
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="inline-flex h-10 w-10 items-center justify-center border-[2px] border-[#2d2d2d] font-heading text-xs font-bold text-white"
                  style={{ background: item.accent, borderRadius: "50%", boxShadow: "2px 2px 0 #2d2d2d" }}
                >
                  {item.brand.slice(0, 2)}
                </div>
                <div>
                  <p className="font-heading text-lg font-bold text-[#2d2d2d]">{item.name}</p>
                  <p className="font-body text-sm text-[#2d2d2d]/65">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="border-t-[3px] border-[#e5e0d8] bg-[#2d2d2d] px-6 py-14">
      <div className="mx-auto max-w-5xl">
        <div
          className="mb-10 border-[3px] border-[#fdfbf7] bg-[#fff9c4] p-6"
          style={{ borderRadius: wobbly, boxShadow: "6px 6px 0 #fdfbf7" }}
        >
          <h3 className="font-heading text-3xl font-bold text-[#2d2d2d] md:text-4xl">
            Ready to build your next growth sprint?
          </h3>
          <p className="mt-3 font-body text-lg text-[#2d2d2d]/80">
            Email <a href="mailto:hello@abiemaxey.com" className="font-bold underline">hello@abiemaxey.com</a> or book a consult to scope your next UGC + web bundle.
          </p>
          <a
            href="#"
            className="mt-5 inline-flex min-h-12 items-center border-[3px] border-[#2d2d2d] bg-white px-6 py-3 font-body font-bold text-[#2d2d2d] transition-all duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#ff4d4d] hover:text-white"
            style={{ borderRadius: wobblyBtn, boxShadow: "4px 4px 0 #2d2d2d" }}
          >
            Booking Link
          </a>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <span
                className="inline-flex h-10 w-10 items-center justify-center border-[2px] border-[#e5e0d8] bg-[#ff4d4d] font-heading text-lg font-bold text-white"
                style={{ borderRadius: wobblyMd, boxShadow: "3px 3px 0 #e5e0d8" }}
              >
                AM
              </span>
              <span className="font-heading text-xl font-bold text-[#fdfbf7]">Abie Maxey</span>
            </div>
            <p className="max-w-xs font-body leading-relaxed text-[#e5e0d8]/70">
              UGC videos and web development for ambitious teams. Working remotely worldwide.
            </p>
          </div>

          <div>
            <h4 className="mb-4 border-b-2 border-dashed border-[#e5e0d8]/30 pb-1 font-heading text-lg font-bold text-[#fdfbf7]">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="font-body text-sm text-[#e5e0d8]/70 transition-colors hover:text-[#ff4d4d] hover:line-through">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 border-b-2 border-dashed border-[#e5e0d8]/30 pb-1 font-heading text-lg font-bold text-[#fdfbf7]">
              Socials
            </h4>
            <ul className="space-y-2">
              {[
                { label: "TikTok", href: "#" },
                { label: "Instagram", href: "#" },
                { label: "LinkedIn", href: "#" },
                { label: "GitHub", href: "#" },
              ].map((social) => (
                <li key={social.label}>
                  <a href={social.href} className="font-body text-sm text-[#e5e0d8]/70 transition-colors hover:text-[#ff4d4d]">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t-2 border-dashed border-[#e5e0d8]/20 pt-6 text-center font-body text-sm text-[#e5e0d8]/50 md:flex md:items-center md:justify-between md:text-left">
          <p>Copyright 2026 Abie Maxey. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Working remotely worldwide.</p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Pricing />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
