"use client";

import Link from "next/link";
import { useState, useEffect, useRef, type ReactNode } from "react";
import { motion, useInView, animate, AnimatePresence, MotionConfig } from "framer-motion";
import {
  ArrowRight, Zap, GraduationCap, ShieldCheck, Menu, X, Plus, Check,
  ChefHat, Utensils, CreditCard, Ticket, Package, Warehouse, BedDouble, HardHat, Hammer, Paintbrush, Sparkles, Users,
  Eye, Languages, Heart, Clock, Shuffle, Repeat, BadgeCheck,
  ClipboardList, Search, Star, type LucideIcon,
} from "lucide-react";

const APP_STORE_URL = "https://apps.apple.com/ca/app/flexo/id6761592119";
const CONTACT_EMAIL = "team@flexo-app.com";
const INSTAGRAM_URL = "https://www.instagram.com/flexo.app";
const PRIVACY_URL = "https://yusei5656.github.io/Flexo-Legal/Privacy-policy.html";
const TERMS_URL = "https://yusei5656.github.io/Flexo-Legal/Terms.html";

const yellowGradientTextStyle = {
  backgroundImage: "linear-gradient(135deg, #fde047 0%, #f59e0b 50%, #d97706 100%)",
  WebkitBackgroundClip: "text" as const,
  backgroundClip: "text" as const,
  WebkitTextFillColor: "transparent" as const,
  color: "transparent",
};

// Set to true once there are partner logos to show
const SHOW_SUPPORTED_BY: boolean = false;

const gradientTextStyle = {
  backgroundImage: "linear-gradient(135deg, #22d3ee 0%, #3b82f6 50%, #8b5cf6 100%)",
  WebkitBackgroundClip: "text" as const,
  backgroundClip: "text" as const,
  WebkitTextFillColor: "transparent" as const,
  color: "transparent",
};

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

type Role = "worker" | "employer";

const navLinks = [
  { id: "vision", label: "Vision" },
  { id: "trust", label: "Trust" },
  { id: "voices", label: "Voices" },
  { id: "how", label: "How it works" },
  { id: "founder", label: "Story" },
];

// Example roles. Each photo is read from public/photos/; the icon shows until the file exists.
const exampleShifts: { icon: LucideIcon; title: string; desc: string; image: string }[] = [
  { icon: ChefHat, title: "Line cook", desc: "Cover a busy dinner service", image: "/photos/shift-line-cook.jpg" },
  { icon: CreditCard, title: "Cashier", desc: "Take orders and payments at the counter", image: "/photos/shift-cashier.jpg" },
  { icon: Utensils, title: "Busser", desc: "Clear and reset tables", image: "/photos/shift-busser.jpg" },
  { icon: Ticket, title: "Event staff", desc: "Check tickets and guide guests", image: "/photos/shift-event-staff.jpg" },
  { icon: Users, title: "Event setup crew", desc: "Set up rooms, stages and seating", image: "/photos/shift-event-setup.jpg" },
  { icon: Package, title: "Packer", desc: "Pack and stack boxes for shipping", image: "/photos/shift-packer.jpg" },
  { icon: Warehouse, title: "Warehouse associate", desc: "Pick, sort and restock shelves", image: "/photos/shift-warehouse.jpg" },
  { icon: BedDouble, title: "Room attendant", desc: "Make beds and prepare guest rooms", image: "/photos/shift-room-attendant.jpg" },
  { icon: Sparkles, title: "Housekeeping", desc: "Clean rooms and restock supplies", image: "/photos/shift-cleaner.jpg" },
  { icon: HardHat, title: "Construction labourer", desc: "Support the crew on site", image: "/photos/shift-construction.jpg" },
  { icon: Hammer, title: "Carpenter helper", desc: "Assist with cutting and assembly", image: "/photos/shift-carpenter-helper.jpg" },
  { icon: Paintbrush, title: "Painter", desc: "Prep and paint walls", image: "/photos/shift-painter.jpg" },
];

const benefits: Record<Role, { title: [string, string]; items: { icon: LucideIcon; text: string; image: string }[] }> = {
  worker: {
    title: ["A way in,", "on your terms."],
    items: [
      { icon: Eye, text: "Job opportunities, instantly visible", image: "/photos/worker-1.jpg" },
      { icon: Languages, text: "Language support, built in", image: "/photos/worker-2.jpg" },
      { icon: Heart, text: "Cultural respect, by default", image: "/photos/worker-3.jpg" },
      { icon: GraduationCap, text: "Skill training through Flexo Sense", image: "/photos/worker-4.jpg" },
    ],
  },
  employer: {
    title: ["A team,", "when you need one."],
    items: [
      { icon: Clock, text: "Fast & reliable staffing", image: "/photos/employer-1.jpg" },
      { icon: Shuffle, text: "Automated matching solutions", image: "/photos/employer-2.jpg" },
      { icon: Repeat, text: "Stable, repeatable operations", image: "/photos/employer-3.jpg" },
      { icon: BadgeCheck, text: "Verified profiles, day one", image: "/photos/employer-4.jpg" },
    ],
  },
};

const stats = [
  { value: 84, decimals: 0, label: "want faster hiring" },
  { value: 77, decimals: 0, label: "still rely on walk-ins" },
  { value: 28.1, decimals: 1, label: "struggle with skill assessment" },
];

const voices = [
  { quote: "I want to work to earn more money. Where can I find work fast for short term?", persona: "Student, 18" },
  { quote: "I'm looking for new opportunities, but how can I find work that fits my schedule?", persona: "Part-time worker, 32" },
  { quote: "I know exactly who's holding this place together — but I'm afraid of losing them.", persona: "HR Manager, 36" },
  { quote: "I've been hiring for weeks and still can't find the right person. Where can I find a worker fast?", persona: "Business Owner, 45" },
];

const pillars = [
  { icon: Zap, label: "I — MATCH", title: "Instant Matching", image: "/photos/app-match.png", desc: "Businesses post shifts in minutes. Nearby workers are notified instantly. Staff secured within hours, not weeks." },
  { icon: GraduationCap, label: "II — TRAIN", title: "Flexo Sense", image: "/photos/app-train.png", desc: "Workers build industry-specific soft and practical skills through AI-powered roleplay before they even apply." },
  { icon: ShieldCheck, label: "III — VERIFY", title: "Verified Profiles", image: "/photos/app-verify.png", desc: "Training completion and past shift ratings are visible on every profile. Hire with confidence, day one." },
];

const steps = [
  { icon: ClipboardList, title: "Post a shift", image: "/photos/app-match.png", desc: "Employers set pay, time, and required skills in minutes." },
  { icon: Search, title: "Pick a shift", image: "/photos/app-step-2.png", desc: "Workers see nearby openings and claim what fits their day." },
  { icon: Zap, title: "Get matched fast", image: "/photos/app-step-3.png", desc: "The system pairs ready workers with the right shifts — within hours." },
  { icon: Star, title: "Work, get paid, build trust", image: "/photos/app-step-4.png", desc: "Complete the shift. Get paid. Earn ratings that grow your reputation." },
];

const faqs = [
  { q: "What is Flexo?", a: "Flexo is a workforce platform that instantly matches workers and businesses for shifts." },
  { q: "Where is Flexo available?", a: "We are starting in Toronto." },
  { q: "Which phones does the app support?", a: "Flexo is available on iOS through the App Store." },
  { q: "How quickly can a shift be filled?", a: "Businesses post shifts in minutes and nearby workers are notified instantly. Flexo is built to secure staff within hours, not weeks." },
  { q: "What is Flexo Sense?", a: "Flexo Sense is AI-powered roleplay training. Workers use it to build industry-specific soft and practical skills before they apply." },
  { q: "How do employers know who they are hiring?", a: "Training completion and past shift ratings are visible on every worker's profile." },
];

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

function AnimatedNumber({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (val) => setDisplay(val),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return <span ref={ref}>{display.toFixed(decimals)}%</span>;
}

// Photo laid over its fallback. It stays hidden until it has loaded, so a missing file just shows the fallback.
function Photo({ src, position = "object-center" }: { src: string; position?: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // The image can finish loading before React attaches onLoad
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt=""
      loading="lazy"
      onLoad={() => setLoaded(true)}
      className={`absolute inset-0 w-full h-full object-cover transition-opacity ${position} ${loaded ? "opacity-100" : "opacity-0"}`}
    />
  );
}

// Fades a block in as it scrolls into view
function FadeIn({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const headingClass = "heading-display font-bold tracking-tight leading-tight";

function DownloadButton({ children }: { children: ReactNode }) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition group"
    >
      {children}
      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
    </a>
  );
}

// Phone frame. Shows the app screenshot, or a simple illustration until the file exists.
function Phone({ icon: Icon, image }: { icon: LucideIcon; image: string }) {
  return (
    <div className="relative mx-auto w-52 md:w-48 lg:w-60 h-64 md:h-60 lg:h-80 overflow-hidden rounded-t-[2rem] border-[7px] border-b-0 border-black bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.25)]" aria-hidden="true">
      <div className="mx-auto h-4 w-16 rounded-b-xl bg-black" />
      <div className="mx-4 mt-5 flex h-24 items-center justify-center rounded-2xl bg-gray-100">
        <Icon className="w-11 h-11 text-black" strokeWidth={1.75} />
      </div>
      <div className="mx-4 mt-4 space-y-2.5">
        <div className="h-2.5 w-3/4 rounded-full bg-gray-300" />
        <div className="h-2.5 rounded-full bg-gray-200" />
        <div className="h-2.5 w-5/6 rounded-full bg-gray-200" />
      </div>
      <Photo src={image} position="object-top" />
    </div>
  );
}

// Cards that step left / right, each with an app screen
function ZigzagCards({ items, dark = false }: { items: { icon: LucideIcon; title: string; desc: string; label?: string; image: string }[]; dark?: boolean }) {
  return (
    <ol className="mx-auto max-w-5xl space-y-8">
      {items.map((item, i) => {
        const right = i % 2 === 1;
        return (
          <li
            key={item.title}
            className={`rounded-3xl px-8 md:px-12 pt-10 md:w-3/4 ${dark ? "bg-white/10" : "bg-gray-50"} ${right ? "md:ml-auto" : ""}`}
          >
            <div className={`flex flex-col gap-8 md:items-center md:justify-between ${right ? "md:flex-row-reverse" : "md:flex-row"}`}>
              <div className="md:max-w-sm md:pb-10">
                {item.label ? (
                  <p className="label-en font-bold text-white/60 mb-3">{item.label}</p>
                ) : (
                  <div className="text-7xl font-black text-black/10 mb-4" aria-hidden="true">{String(i + 1).padStart(2, "0")}</div>
                )}
                <h3 className={`text-2xl font-bold mb-3 ${dark ? "text-white" : "text-black"}`}>{item.title}</h3>
                <p className={`leading-relaxed ${dark ? "text-white/70" : "text-gray-600"}`}>{item.desc}</p>
              </div>
              <div className="shrink-0 md:self-end">
                <Phone icon={item.icon} image={item.image} />
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function InstagramIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <linearGradient id="instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f09433" />
          <stop offset="25%" stopColor="#e6683c" />
          <stop offset="50%" stopColor="#dc2743" />
          <stop offset="75%" stopColor="#cc2366" />
          <stop offset="100%" stopColor="#bc1888" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="url(#instagram-gradient)" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="url(#instagram-gradient)" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="url(#instagram-gradient)" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  const [benefitRole, setBenefitRole] = useState<Role>("worker");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);

  // Lock body scroll when the menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Show the floating download bar once the hero has scrolled away
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting));
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    // Wait for the body scroll lock to be released
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <main id="top" className="min-h-screen bg-white text-black pb-20">
        {/* === HEADER === */}
        <nav className="sticky top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between gap-4">
            <button onClick={() => scrollTo("top")} className="text-xl font-bold tracking-tight">
              Flexo
            </button>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
              {navLinks.map((link) => (
                <button key={link.id} onClick={() => scrollTo(link.id)} className="hover:text-black transition">
                  {link.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/employers#form"
                className="px-5 py-2 border border-black bg-white text-blue-600 text-sm font-semibold rounded-full hover:bg-gray-100 transition whitespace-nowrap"
              >
                For employers
              </Link>
              <button onClick={() => setMobileMenuOpen(true)} className="md:hidden p-1 text-black" aria-label="Open menu">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </nav>

        {/* === MENU OVERLAY === */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-white z-[60] overflow-y-auto"
            >
              <div className="flex flex-col min-h-full">
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                  <div className="text-xl font-bold tracking-tight">Flexo</div>
                  <button onClick={() => setMobileMenuOpen(false)} className="p-1" aria-label="Close menu">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center gap-8 px-6 py-8">
                  {navLinks.map((link, i) => (
                    <motion.button
                      key={link.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
                      onClick={() => scrollTo(link.id)}
                      className="text-3xl font-bold text-black hover:text-gray-500 transition"
                    >
                      {link.label}
                    </motion.button>
                  ))}
                </div>

                <div className="px-6 pb-12 text-center">
                  <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="inline-block transition hover:scale-105">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/app-store-badge.svg" alt="Download on the App Store" width={203} height={68} className="h-[68px] w-auto" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* === 1. HERO: Toronto video, then copy === */}
        <section ref={heroRef} className="px-4 md:px-6 pt-8 pb-16">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden mb-24"
              style={{ aspectRatio: "21 / 9" }}
            >
              <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
                <source src="/hero.mp4" type="video/mp4" />
              </video>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-center max-w-5xl mx-auto"
            >
              <p className="label-en font-bold text-gray-500 mb-8">FLEXO · MATCH · TRAIN · VERIFY</p>
              <h1 className="heading-display font-bold tracking-tight text-5xl md:text-7xl lg:text-8xl mb-10 text-black leading-tight">
                <span className="block text-black">Looking for work?</span>
                <span className="block text-black">Looking for workers?</span>
                <span className="block mt-4" style={gradientTextStyle}>Flexo.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-10">
                The workforce platform that instantly matches workers and businesses — built on speed, skill, and respect.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="inline-block transition hover:scale-105">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/app-store-badge.svg" alt="Download on the App Store" width={174} height={58} className="h-[58px] w-auto" />
                </a>
                <Link
                  href="/employers#form"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-black bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition group"
                >
                  For employers
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* === 2. EXAMPLE SHIFTS === */}
        <section id="shifts" className="py-16 md:py-24 px-6 border-t border-gray-100 scroll-mt-24">
          <FadeIn className="max-w-6xl mx-auto">
            <div className="text-center mb-10 md:mb-14">
              <p className="label-en font-bold text-gray-500 mb-5">SHIFTS</p>
              <h2 className={`${headingClass} text-5xl md:text-7xl text-black`}>
                Shifts like these,<br />
                near you.
              </h2>
              <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-10 text-lg text-gray-600">
                {["See openings nearby", "Claim what fits your day", "Work, then get paid"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-black" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-8 md:gap-y-10">
              {exampleShifts.map(({ icon: Icon, ...s }) => (
                <li key={s.title}>
                  <div className="relative aspect-[7/5] rounded-2xl overflow-hidden bg-gray-50 flex items-center justify-center mb-4">
                    <Icon className="w-12 h-12 text-gray-400" strokeWidth={1.5} aria-hidden="true" />
                    <Photo src={s.image} />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-black mb-1">{s.title}</h3>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">{s.desc}</p>
                </li>
              ))}
            </ul>
            <div className="text-center mt-12">
              <DownloadButton>Find shifts near you</DownloadButton>
              <p className="text-xs text-gray-500 mt-6">Example roles. Open the app to see current shifts.</p>
            </div>
          </FadeIn>
        </section>

        {/* === 3. VISION: workers / employers === */}
        <section id="vision" className="py-16 md:py-24 px-6 border-t border-gray-100 scroll-mt-24">
          <FadeIn className="max-w-6xl mx-auto">
            <div className="text-center mb-10 md:mb-12">
              <p className="label-en font-bold text-gray-500 mb-5">A BRIDGE, NOT A MARKETPLACE</p>
              <h2 className={`${headingClass} text-5xl md:text-7xl text-black`}>
                Connecting people<br />
                and the work<br />
                that <span style={gradientTextStyle}>needs them.</span>
              </h2>
            </div>

            <div role="group" aria-label="Show benefits" className="flex justify-center gap-3 mb-10">
              {(["worker", "employer"] as const).map((role) => (
                <button
                  key={role}
                  type="button"
                  aria-pressed={benefitRole === role}
                  onClick={() => setBenefitRole(role)}
                  className={`rounded-full px-6 md:px-8 py-3 font-semibold transition-colors duration-500 ${
                    benefitRole === role ? "bg-black text-white" : "bg-gray-100 text-black hover:bg-gray-200"
                  }`}
                >
                  {role === "worker" ? "For workers" : "For employers"}
                </button>
              ))}
            </div>

            <h3 className="heading-section font-bold tracking-tight text-center text-3xl md:text-4xl text-black mb-8">
              {benefits[benefitRole].title[0]}<br />
              {benefits[benefitRole].title[1]}
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-8 mb-12">
              {benefits[benefitRole].items.map(({ icon: Icon, text, image }) => (
                <li key={text}>
                  <div className="relative aspect-[7/5] rounded-2xl overflow-hidden bg-gray-50 flex items-center justify-center mb-4">
                    <Icon className="w-12 h-12 text-gray-400" strokeWidth={1.5} aria-hidden="true" />
                    <Photo src={image} />
                  </div>
                  <p className="text-base md:text-lg text-gray-700 leading-snug">{text}</p>
                </li>
              ))}
            </ul>
            <div className="text-center">
              {benefitRole === "worker" ? (
                <DownloadButton>Start working with Flexo</DownloadButton>
              ) : (
                <Link
                  href="/employers"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition group"
                >
                  Start looking for talent on Flexo
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </Link>
              )}
            </div>
          </FadeIn>
        </section>

        {/* === 4. STATS === */}
        <section className="px-4 md:px-6 pb-16 md:pb-24">
          <FadeIn className="max-w-7xl mx-auto">
            <div className="border-y border-gray-200 py-10 md:py-14">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-5xl md:text-7xl font-black mb-3 tracking-tight tabular-nums" style={gradientTextStyle}>
                      <AnimatedNumber value={stat.value} decimals={stat.decimals} />
                    </div>
                    <p className="text-xs md:text-sm text-gray-500 uppercase tracking-widest font-semibold leading-tight px-2">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-center text-xs text-gray-500 mt-12 italic">
                Source: Flexo restaurant employer and manager survey, Dec 2025 – Mar 2026
              </p>
            </div>
          </FadeIn>
        </section>

        {/* === 5. VOICES === */}
        <section id="voices" className="py-16 md:py-24 px-6 border-t border-gray-100 bg-gray-50 scroll-mt-24">
          <FadeIn className="max-w-7xl mx-auto">
            <div className="text-center mb-10 md:mb-14">
              <p className="label-en font-bold text-gray-500 mb-5">REAL VOICES, REAL PROBLEMS</p>
              <h2 className={`${headingClass} text-5xl md:text-7xl text-black`}>
                Four people.<br />
                One broken system.
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {voices.map((v) => (
                <div key={v.persona} className="bg-white border border-gray-200 rounded-3xl p-10 hover:border-black transition">
                  <p className="text-xl md:text-2xl text-black font-medium leading-relaxed mb-6">&ldquo;{v.quote}&rdquo;</p>
                  <p className="label-en font-bold text-gray-500">— {v.persona}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mt-12 leading-relaxed">
              Different lives, different needs — but all stuck in the same outdated system. Flexo is built to answer all of them, at once.
            </p>
          </FadeIn>
        </section>

        {/* === 6. TRUST === */}
        <section id="trust" className="px-4 md:px-6 py-8 md:py-10 scroll-mt-24">
          <FadeIn className="max-w-7xl mx-auto">
            <div className="bg-black rounded-3xl py-16 md:py-24 px-4 md:px-16">
              <div className="text-center mb-10 md:mb-14 px-4">
                <p className="label-en font-bold text-white/60 mb-5">TRUST</p>
                <h2 className={`${headingClass} text-5xl md:text-7xl text-white mb-7`}>
                  Trust isn&apos;t a feature.<br />
                  It&apos;s the foundation.
                </h2>
                <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl mx-auto">
                  Three integrated systems work together so every shift on Flexo is filled by someone ready, vetted, and reliable.
                </p>
              </div>
              <ZigzagCards items={pillars} dark />
            </div>
          </FadeIn>
        </section>

        {/* === 7. HOW IT WORKS === */}
        <section id="how" className="py-16 md:py-24 px-6 border-t border-gray-100 scroll-mt-24">
          <FadeIn className="max-w-7xl mx-auto">
            <div className="text-center mb-10 md:mb-14">
              <p className="label-en font-bold text-gray-500 mb-5">HOW IT WORKS</p>
              <h2 className={`${headingClass} text-5xl md:text-7xl text-black`}>
                From idea to income,<br />
                in four steps.
              </h2>
            </div>
            <ZigzagCards items={steps} />
          </FadeIn>
        </section>

        {/* === 8. A NEW CATEGORY === */}
        <section className="py-16 md:py-24 px-6 border-t border-gray-100">
          <FadeIn className="max-w-5xl mx-auto text-center">
            <p className="label-en font-bold text-gray-500 mb-6">A NEW CATEGORY</p>
            <h2 className={`${headingClass} text-5xl md:text-7xl lg:text-8xl text-black mb-8`}>
              <span className="block text-black">Full-time.</span>
              <span className="block text-black">Part-time.</span>
              <span className="block mt-6" style={gradientTextStyle}>+ Flexo.</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              A new way to work — one that fits your life, not the other way around. Built for the people who keep cities running.
            </p>
          </FadeIn>
        </section>

        {/* === 9. OUR STANDARD === */}
        <section className="py-16 md:py-24 px-6 border-t border-gray-100">
          <FadeIn className="max-w-4xl mx-auto text-center">
            <p className="label-en font-bold text-gray-500 mb-5">OUR STANDARD</p>
            <h2 className={`${headingClass} text-5xl md:text-7xl text-black mb-7`}>
              A standard,<br />
              <span style={gradientTextStyle}>redefined.</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Flexo is more than an app. It&apos;s a quiet argument that shift work deserves the same care, design, and respect as any other kind of work. We built it for the people who keep cities running. We hope you&apos;ll see the difference.
            </p>
          </FadeIn>
        </section>

        {/* === 10. STORY === */}
        <section id="founder" className="py-16 md:py-24 px-6 border-t border-gray-100 bg-gray-50 scroll-mt-24">
          <FadeIn className="max-w-3xl mx-auto">
            <div className="text-center mb-10 md:mb-12">
              <p className="label-en font-bold text-gray-500 mb-6">STORY</p>
              <h2 className={`${headingClass} text-4xl md:text-6xl text-black`}>Why Flexo exists.</h2>
            </div>
            <div className="space-y-8 text-lg md:text-xl text-gray-700 leading-relaxed italic">
              <p>
                Born from my experiences living across different countries, cultures, and communities, Flexo was inspired by the challenges, voices, and stories of people from many different backgrounds.
              </p>
              <p>
                Flexo&apos;s mission is to help create a society where differences are embraced with respect, and where people feel more connected to one another.
              </p>
              <p className="text-black">Helping even one more person look forward to tomorrow — through Flexo.</p>
            </div>
            <div className="mt-10 pt-8 border-t border-gray-200">
              <p className="text-base font-bold text-black">Yusei Okada</p>
              <p className="text-sm text-gray-500 mt-1">Founder, Flexo</p>
            </div>
          </FadeIn>
        </section>

        {/* === 11. SUPPORTED BY === */}
        {SHOW_SUPPORTED_BY && (
          <section className="py-12 md:py-20 px-6 border-t border-gray-100 overflow-hidden">
            <div className="max-w-5xl mx-auto text-center mb-6">
              <h2 className={`${headingClass} text-4xl md:text-6xl mb-6`}>
                <span style={yellowGradientTextStyle}>Supported by</span>
              </h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Be among the first teams in Toronto to hire on Flexo.
              </p>
            </div>
            {/* Replace the empty circles with partner logos */}
            <motion.div
              className="flex w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 28, ease: "linear", repeat: Infinity }}
              aria-hidden="true"
            >
              {Array.from({ length: 28 }).map((_, i) => (
                <div key={i} className="flex-none px-5 md:px-8">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gray-100 border border-gray-200" />
                </div>
              ))}
            </motion.div>
          </section>
        )}

        {/* === 12. FAQ === */}
        <section id="faq" className="py-16 md:py-24 px-6 border-t border-gray-100 scroll-mt-24">
          <FadeIn className="max-w-3xl mx-auto">
            <div className="text-center mb-10 md:mb-12">
              <p className="label-en font-bold text-gray-500 mb-6">FAQ</p>
              <h2 className={`${headingClass} text-4xl md:text-6xl text-black`}>Common questions.</h2>
            </div>
            <div className="border-t border-gray-200">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-gray-200">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-lg md:text-xl font-bold text-black [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus className="w-5 h-5 shrink-0 transition group-open:rotate-45" aria-hidden="true" />
                  </summary>
                  <p className="pr-10 pb-6 text-gray-600 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* === 13. DOWNLOAD === */}
        <section id="waitlist" className="py-16 md:py-24 px-6 border-t border-gray-100 scroll-mt-24">
          <FadeIn className="max-w-3xl mx-auto text-center">
            <p className="label-en font-bold text-gray-500 mb-6">AVAILABLE NOW</p>
            <h2 className={`${headingClass} text-5xl md:text-7xl text-black mb-8`}>
              Get the<br />
              <span style={gradientTextStyle}>Flexo app.</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-xl mx-auto leading-relaxed">
              Flexo is live on the App Store. Download it now to start matching shifts and workers in Toronto.
            </p>
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="inline-block transition hover:scale-105">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/app-store-badge.svg" alt="Download on the App Store" width={203} height={68} className="h-[68px] w-auto" />
            </a>
            <p className="text-xs text-gray-500 mt-8">
              Available on iOS. Questions? Reach us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline hover:text-black transition">{CONTACT_EMAIL}</a>.
            </p>
          </FadeIn>
        </section>

        {/* === FOOTER === */}
        <footer className="border-t border-gray-100 py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="font-bold text-black text-lg">Flexo</div>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Follow Flexo on Instagram" className="flex items-center gap-2 group">
                <InstagramIcon />
                <span className="text-gray-600 group-hover:text-black transition font-medium">@flexo.app</span>
              </a>
            </div>
            <div className="flex items-center gap-6">
              <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="hover:text-black transition">Privacy</a>
              <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-black transition">Terms</a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-black transition">Contact</a>
            </div>
            <div>© 2026 Flexo. All rights reserved.</div>
          </div>
        </footer>

        {/* === FLOATING DOWNLOAD BAR === */}
        <AnimatePresence>
          {pastHero && !mobileMenuOpen && (
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              transition={{ duration: 0.25 }}
              className="fixed bottom-4 inset-x-0 z-40 flex items-center justify-center gap-3 px-4 pointer-events-none"
            >
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="pointer-events-auto block transition hover:scale-105">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/app-store-badge.svg" alt="Download on the App Store" width={162} height={54} className="h-[54px] w-auto" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="pointer-events-auto flex w-12 h-12 items-center justify-center rounded-full border border-white/40 bg-black text-white hover:bg-gray-800 transition"
              >
                <Menu className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
