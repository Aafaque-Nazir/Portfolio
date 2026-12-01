import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Globe,
  ShoppingCart,
  Layers,
  ArrowRight,
  Check,
} from "lucide-react";
import ProcessTimeline from "../components/ui/ProcessTimeline";

const packages = [
  {
    index: "01",
    title: "Websites",
    benefitTag: "Primary Focus",
    recommendedFor: "Businesses & Portfolios",
    description:
      "Websites and landing pages built from scratch to load fast and work cleanly on mobile phones.",
    features: [
      "Custom Next.js & React setup",
      "Responsive mobile-first layout",
      "Fast page load optimization",
      "SEO meta tags & search schema",
    ],
    icon: Globe,
    highlight: true,
    ctaText: "Start a Website",
  },
  {
    index: "02",
    title: "Custom Online Stores",
    benefitTag: "E-Commerce",
    recommendedFor: "Brands & Merchants",
    description:
      "Fast online stores with instant product search, clean cart handling, and smooth checkout.",
    features: [
      "Custom storefront & catalog search",
      "Cart & checkout flow setup",
      "Inventory & category filtering",
      "Direct WhatsApp order flow",
    ],
    icon: ShoppingCart,
    highlight: false,
    ctaText: "Build Your Store",
  },
  {
    index: "03",
    title: "Custom Web Applications",
    benefitTag: "Full-Stack",
    recommendedFor: "Startups & SaaS",
    description:
      "Custom dashboards, client portals, and web tools backed by real databases and user login.",
    features: [
      "Admin dashboards & portals",
      "User login & permissions",
      "PostgreSQL & Supabase data",
      "REST APIs & live updates",
    ],
    icon: Layers,
    highlight: false,
    ctaText: "Build Web App",
  },
];

const ServiceRow = ({ pkg }) => {
  const navigate = useNavigate();
  const Icon = pkg.icon;
  const isHighlight = pkg.highlight;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      onClick={() => navigate("/contact/", { state: { plan: pkg.title } })}
      className={`group relative rounded-2xl p-5 sm:p-7 cursor-pointer hover:-translate-y-0.5 transition-all ${
        isHighlight ? "glass-panel-accent" : "glass-panel glass-panel-hover"
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start lg:items-center">
        {/* Left: Index, Icon, Title, Summary */}
        <div className="lg:col-span-5 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center border shrink-0 ${
                isHighlight
                  ? "border-accent/35 bg-amber-500/15 text-accent"
                  : "glass-pill text-zinc-300 group-hover:text-accent group-hover:border-accent/35"
              }`}
            >
              <Icon className="w-4 h-4" />
            </div>

            <span className="text-[11px] font-mono text-zinc-500 font-semibold">
              {pkg.index}
            </span>

            {pkg.benefitTag && (
              <span
                className={`inline-flex items-center text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border whitespace-nowrap ${
                  isHighlight
                    ? "text-accent bg-amber-500/15 border-accent/35 font-semibold"
                    : "glass-pill text-zinc-400 group-hover:text-zinc-200"
                }`}
              >
                {pkg.benefitTag}
              </span>
            )}
          </div>

          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block mb-1">
            For {pkg.recommendedFor}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
            {pkg.title}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
            {pkg.description}
          </p>
        </div>

        {/* Middle: Deliverables Grid */}
        <div className="lg:col-span-5 pt-4 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-white/10 min-w-0">
          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block mb-2.5">
            What&apos;s Included
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {pkg.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${
                    isHighlight
                      ? "bg-amber-500/15 border-accent/35 text-accent"
                      : "glass-pill text-zinc-300 group-hover:border-accent/35 group-hover:text-accent"
                  }`}
                >
                  <Check size={10} />
                </span>
                <span className="leading-snug font-light">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Direct Action */}
        <div className="lg:col-span-2 flex lg:justify-end pt-2 lg:pt-0">
          <Link
            to="/contact/"
            state={{ plan: pkg.title }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full lg:w-auto inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs tracking-wide transition-all active:scale-[0.98] whitespace-nowrap ${
              isHighlight
                ? "bg-white hover:bg-zinc-200 text-zinc-950 font-semibold shadow-sm"
                : "glass-pill hover:bg-white/[0.1] text-zinc-200 hover:text-white hover:border-white/25 font-medium"
            }`}
          >
            <span>{pkg.ctaText}</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section
      id="services"
      aria-label="Web Development Services by Aafaque Nazir"
      className="relative w-full min-h-screen flex flex-col items-center justify-start bg-transparent text-white pt-24 sm:pt-32 pb-20"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10 flex flex-col">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-accent font-semibold block mb-2">
              Services
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase leading-[0.96]">
              Web Development Services
            </h1>
            <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed mt-3">
              Custom websites, e-commerce stores, and web apps built for businesses in Navi Mumbai, Mumbai, India, and worldwide.
            </p>
          </div>

          <Link
            to="/contact/"
            className="self-start lg:self-end inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-pill hover:border-accent/45 text-xs font-mono text-zinc-200 hover:text-white transition-all shrink-0"
          >
            <span>Ask About a Project</span>
            <ArrowRight className="w-3.5 h-3.5 text-accent" />
          </Link>
        </div>

        {/* Service Track Rows */}
        <div className="flex flex-col gap-4 w-full mb-14">
          {packages.map((pkg) => (
            <ServiceRow key={pkg.index} pkg={pkg} />
          ))}
        </div>

        <div className="w-full border-t border-white/10 pt-10">
          <ProcessTimeline />
        </div>
      </div>
    </section>
  );
};

export default Services;
