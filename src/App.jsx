import { AnimatePresence, animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

const navLinks = [
  { label: "Impact", href: "#impact" },
  { label: "Features", href: "#features" },
  { label: "Process", href: "#process" },
  { label: "Stories", href: "#stories" },
  { label: "Contact", href: "#contact" },
];

const metrics = [
  { value: 120, suffix: "+", label: "tons of waste diverted in year one." },
  { value: 48, suffix: "", label: "verified partners across the supply chain." },
  { value: 99, suffix: "%", label: "clarity score from launch-page reviews." },
  { value: 24, suffix: "/7", label: "brand support with no marketing noise." },
];

const heroStats = [
  { value: 82, suffix: "%", label: "cleaner brand storytelling" },
  { value: 128, suffix: "", label: "trees planted from every launch" },
  { value: 94, suffix: "%", label: "recycled materials in the system" },
  { value: 31, suffix: "", label: "community projects supported" },
];

const features = [
  { icon: "01", title: "A sharper visual thesis", copy: "The new system uses high contrast, cinematic spacing, and editorial type so the page reads like a statement, not a template." },
  { icon: "02", title: "Motion with intent", copy: "Animation now reinforces hierarchy and momentum instead of just decorating the layout." },
  { icon: "03", title: "Proof that feels alive", copy: "Impact numbers, testimonials, and process cues are presented like a magazine spread with stronger rhythm." },
];

const processSteps = [
  { title: "Define the stance", copy: "Lead with a promise that sounds like a point of view, not a slogan." },
  { title: "Build the proof", copy: "Stack metrics, trust signals, and concrete results so the story feels earned." },
  { title: "Shape the rhythm", copy: "Mix scale, color, and layout so each section lands with a different energy." },
  { title: "Close with force", copy: "End with a clear next step that feels designed, not appended." },
];

const testimonials = [
  { quote: "The redesign finally feels like a brand world, not a default landing page.", name: "Ava Reed", role: "Brand Strategist", initials: "AR" },
  { quote: "The hierarchy is much stronger now. You notice the message before the pixels.", name: "Jordan Miles", role: "Product Founder", initials: "JM" },
  { quote: "It feels premium, editorial, and a little unexpected, which is exactly the right move.", name: "Nina Shah", role: "Creative Director", initials: "NS" },
];

const galleryCards = [
  { title: "Signal over noise", copy: "The page now commits to one clear visual idea and repeats it with variation.", className: "bg-[radial-gradient(circle_at_20%_24%,rgba(168,208,191,0.28),transparent_24%),radial-gradient(circle_at_82%_14%,rgba(201,111,74,0.22),transparent_20%),radial-gradient(circle_at_68%_82%,rgba(8,17,13,0.34),transparent_26%),linear-gradient(135deg,#1a3429_0%,#0f1f18_42%,#6d8b74_100%)]" },
  { title: "Tactile contrast", copy: "Dark surfaces, warm light cards, and sharp accents create a more designed feel.", className: "bg-[radial-gradient(circle_at_18%_22%,rgba(255,255,255,0.16),transparent_20%),radial-gradient(circle_at_72%_28%,rgba(201,111,74,0.22),transparent_18%),linear-gradient(135deg,#f0e5d4_0%,#b7c8b6_55%,#557060_100%)]" },
  { title: "An editorial mood", copy: "Typography and spacing do more of the talking, which makes the page feel less generic.", className: "bg-[radial-gradient(circle_at_14%_18%,rgba(255,255,255,0.16),transparent_18%),radial-gradient(circle_at_78%_76%,rgba(24,55,43,0.26),transparent_20%),linear-gradient(135deg,#d8c7a8_0%,#9b8f73_52%,#32493b_100%)]" },
];

const marqueeItems = ["Editorial eco branding", "High-contrast storytelling", "Premium motion system", "Launch-ready conversion", "Bolder visual hierarchy"];

function svgDataUri(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const techScenes = [
  {
    title: "Edge dashboard",
    caption: "A control-room view with live metrics, ambient glow, and a tactile glass UI.",
    src: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" fill="none">
        <defs>
          <linearGradient id="g1" x1="160" y1="90" x2="1020" y2="810" gradientUnits="userSpaceOnUse">
            <stop stop-color="#08110d"/>
            <stop offset="0.48" stop-color="#103126"/>
            <stop offset="1" stop-color="#d9c7a7"/>
          </linearGradient>
          <linearGradient id="g2" x1="250" y1="160" x2="940" y2="780" gradientUnits="userSpaceOnUse">
            <stop stop-color="#1c4a37"/>
            <stop offset="1" stop-color="#c96f4a"/>
          </linearGradient>
          <radialGradient id="g3" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(700 260) rotate(90) scale(340 500)">
            <stop stop-color="#a8d0bf" stop-opacity="0.7"/>
            <stop offset="1" stop-color="#a8d0bf" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="900" rx="42" fill="url(#g1)"/>
        <circle cx="180" cy="150" r="110" fill="#a8d0bf" fill-opacity="0.12"/>
        <circle cx="1020" cy="170" r="180" fill="#c96f4a" fill-opacity="0.18"/>
        <circle cx="870" cy="690" r="220" fill="#18372b" fill-opacity="0.5"/>
        <rect x="110" y="130" width="980" height="650" rx="34" fill="#07100c" fill-opacity="0.55" stroke="#dce8dd" stroke-opacity="0.14"/>
        <rect x="150" y="180" width="520" height="90" rx="24" fill="#0f2018" fill-opacity="0.82" stroke="#a8d0bf" stroke-opacity="0.18"/>
        <rect x="150" y="308" width="310" height="260" rx="30" fill="#11261d" fill-opacity="0.9" stroke="#a8d0bf" stroke-opacity="0.14"/>
        <rect x="490" y="308" width="290" height="260" rx="30" fill="#0f1f18" fill-opacity="0.9" stroke="#a8d0bf" stroke-opacity="0.14"/>
        <rect x="808" y="180" width="240" height="388" rx="32" fill="#11261d" fill-opacity="0.92" stroke="#a8d0bf" stroke-opacity="0.14"/>
        <rect x="150" y="602" width="898" height="124" rx="28" fill="#0b1712" fill-opacity="0.9" stroke="#a8d0bf" stroke-opacity="0.12"/>
        <rect x="182" y="218" width="130" height="14" rx="7" fill="#f6f2ea" fill-opacity="0.6"/>
        <rect x="182" y="214" width="270" height="22" rx="11" fill="url(#g2)"/>
        <rect x="182" y="350" width="220" height="18" rx="9" fill="#a8d0bf" fill-opacity="0.75"/>
        <rect x="182" y="384" width="180" height="18" rx="9" fill="#f6f2ea" fill-opacity="0.38"/>
        <rect x="182" y="420" width="250" height="18" rx="9" fill="#f6f2ea" fill-opacity="0.24"/>
        <circle cx="520" cy="423" r="88" stroke="#a8d0bf" stroke-opacity="0.22" stroke-width="22"/>
        <circle cx="520" cy="423" r="54" stroke="#c96f4a" stroke-opacity="0.58" stroke-width="22"/>
        <rect x="846" y="218" width="148" height="150" rx="24" fill="#0a1510" stroke="#a8d0bf" stroke-opacity="0.12"/>
        <rect x="846" y="388" width="148" height="122" rx="24" fill="#c96f4a" fill-opacity="0.18" stroke="#a8d0bf" stroke-opacity="0.12"/>
        <rect x="184" y="640" width="180" height="18" rx="9" fill="#a8d0bf" fill-opacity="0.8"/>
        <rect x="184" y="676" width="520" height="14" rx="7" fill="#f6f2ea" fill-opacity="0.28"/>
        <rect x="184" y="706" width="380" height="14" rx="7" fill="#f6f2ea" fill-opacity="0.2"/>
        <rect x="776" y="648" width="214" height="56" rx="18" fill="#a8d0bf" fill-opacity="0.14"/>
      </svg>
    `),
  },
  {
    title: "AI hardware stack",
    caption: "A close-up style composition with chips, traces, and status lights.",
    src: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" fill="none">
        <defs>
          <linearGradient id="h1" x1="100" y1="100" x2="1100" y2="820" gradientUnits="userSpaceOnUse">
            <stop stop-color="#07100c"/>
            <stop offset="0.45" stop-color="#132d23"/>
            <stop offset="1" stop-color="#8faf9b"/>
          </linearGradient>
          <linearGradient id="h2" x1="360" y1="250" x2="840" y2="680" gradientUnits="userSpaceOnUse">
            <stop stop-color="#f4ebdc"/>
            <stop offset="0.5" stop-color="#a8d0bf"/>
            <stop offset="1" stop-color="#c96f4a"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="900" rx="42" fill="url(#h1)"/>
        <circle cx="220" cy="180" r="140" fill="#c96f4a" fill-opacity="0.18"/>
        <circle cx="1000" cy="180" r="170" fill="#a8d0bf" fill-opacity="0.14"/>
        <circle cx="930" cy="720" r="230" fill="#f4ebdc" fill-opacity="0.08"/>
        <rect x="120" y="160" width="960" height="580" rx="40" fill="#08110d" fill-opacity="0.5" stroke="#dce8dd" stroke-opacity="0.1"/>
        <rect x="220" y="245" width="760" height="420" rx="34" fill="#10261d" fill-opacity="0.92" stroke="#a8d0bf" stroke-opacity="0.16"/>
        <rect x="306" y="330" width="160" height="160" rx="24" fill="#07100c" stroke="#a8d0bf" stroke-opacity="0.2"/>
        <rect x="520" y="330" width="160" height="160" rx="24" fill="#0f1f18" stroke="#a8d0bf" stroke-opacity="0.2"/>
        <rect x="734" y="330" width="160" height="160" rx="24" fill="#0b1712" stroke="#a8d0bf" stroke-opacity="0.2"/>
        <rect x="260" y="555" width="680" height="36" rx="18" fill="url(#h2)"/>
        <path d="M200 250H1000" stroke="#f4ebdc" stroke-opacity="0.16" stroke-width="2"/>
        <path d="M200 700H1000" stroke="#f4ebdc" stroke-opacity="0.16" stroke-width="2"/>
        <circle cx="386" cy="410" r="44" fill="#c96f4a" fill-opacity="0.72"/>
        <circle cx="600" cy="410" r="44" fill="#a8d0bf" fill-opacity="0.72"/>
        <circle cx="814" cy="410" r="44" fill="#f4ebdc" fill-opacity="0.72"/>
        <path d="M386 246V306M600 246V306M814 246V306" stroke="#a8d0bf" stroke-opacity="0.38" stroke-width="8"/>
        <path d="M386 494V555M600 494V555M814 494V555" stroke="#c96f4a" stroke-opacity="0.38" stroke-width="8"/>
        <rect x="286" y="740" width="620" height="16" rx="8" fill="#a8d0bf" fill-opacity="0.42"/>
      </svg>
    `),
  },
  {
    title: "Future lab scene",
    caption: "A cinematic product-shot mood with luminous panels and soft depth.",
    src: svgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" fill="none">
        <defs>
          <linearGradient id="l1" x1="120" y1="120" x2="1080" y2="780" gradientUnits="userSpaceOnUse">
            <stop stop-color="#0a1510"/>
            <stop offset="0.5" stop-color="#1b3e30"/>
            <stop offset="1" stop-color="#f0e4d4"/>
          </linearGradient>
          <linearGradient id="l2" x1="240" y1="180" x2="940" y2="700" gradientUnits="userSpaceOnUse">
            <stop stop-color="#c96f4a"/>
            <stop offset="0.55" stop-color="#a8d0bf"/>
            <stop offset="1" stop-color="#f4ebdc"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="900" rx="42" fill="url(#l1)"/>
        <circle cx="220" cy="170" r="150" fill="#a8d0bf" fill-opacity="0.16"/>
        <circle cx="960" cy="250" r="190" fill="#c96f4a" fill-opacity="0.18"/>
        <circle cx="690" cy="760" r="240" fill="#f4ebdc" fill-opacity="0.09"/>
        <rect x="120" y="140" width="960" height="620" rx="40" fill="#08110d" fill-opacity="0.42" stroke="#dce8dd" stroke-opacity="0.12"/>
        <rect x="210" y="206" width="320" height="500" rx="38" fill="#10261d" fill-opacity="0.88" stroke="#a8d0bf" stroke-opacity="0.14"/>
        <rect x="560" y="206" width="420" height="212" rx="34" fill="#0b1712" fill-opacity="0.92" stroke="#a8d0bf" stroke-opacity="0.14"/>
        <rect x="560" y="450" width="420" height="256" rx="34" fill="#132d23" fill-opacity="0.92" stroke="#a8d0bf" stroke-opacity="0.14"/>
        <rect x="250" y="250" width="240" height="18" rx="9" fill="#f4ebdc" fill-opacity="0.58"/>
        <rect x="250" y="286" width="190" height="18" rx="9" fill="#a8d0bf" fill-opacity="0.64"/>
        <rect x="250" y="324" width="220" height="18" rx="9" fill="#f4ebdc" fill-opacity="0.34"/>
        <rect x="250" y="396" width="240" height="180" rx="28" fill="url(#l2)" fill-opacity="0.18"/>
        <rect x="598" y="248" width="306" height="28" rx="14" fill="url(#l2)"/>
        <rect x="598" y="306" width="260" height="18" rx="9" fill="#f4ebdc" fill-opacity="0.38"/>
        <rect x="598" y="340" width="230" height="18" rx="9" fill="#a8d0bf" fill-opacity="0.46"/>
        <rect x="604" y="492" width="108" height="108" rx="24" fill="#a8d0bf" fill-opacity="0.16"/>
        <rect x="730" y="492" width="108" height="108" rx="24" fill="#c96f4a" fill-opacity="0.16"/>
        <rect x="856" y="492" width="88" height="108" rx="24" fill="#f4ebdc" fill-opacity="0.16"/>
        <rect x="604" y="630" width="340" height="20" rx="10" fill="#f4ebdc" fill-opacity="0.32"/>
      </svg>
    `),
  },
];

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, copy, centered = false }) {
  return (
    <div className={cx(centered && "text-center")}>
      {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
      <h2 className="section-title mt-5">{title}</h2>
      {copy ? <p className={cx("section-copy", centered && "mx-auto")}>{copy}</p> : null}
    </div>
  );
}

function CountUp({ value, suffix = "", duration = 1.4 }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.7 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, { duration, ease: "easeOut", onUpdate: (latest) => setDisplay(latest) });
    return () => controls.stop();
  }, [duration, isInView, prefersReducedMotion, value]);

  const formatted = useMemo(() => Math.round(display).toLocaleString("en-US"), [display]);
  return <span ref={ref}>{formatted}{suffix}</span>;
}

function MarqueeRow() {
  return (
    <div className="overflow-hidden border-y border-mint/10 bg-[#08110d] py-3">
      <motion.div
        className="flex min-w-max items-center gap-8 whitespace-nowrap text-xs font-bold uppercase tracking-[0.34em] text-mint/78"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      >
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8">
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-terra/90" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const heroDrift = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#07100c]">
      <motion.div className="fixed left-0 top-0 z-[60] h-1 origin-left bg-[linear-gradient(90deg,#a8d0bf,#c96f4a,#f1d5b8)] shadow-[0_0_18px_rgba(201,111,74,0.35)]" style={{ width: progressWidth }} />

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div className="absolute left-[-6rem] top-14 h-80 w-80 rounded-full bg-mint/12 blur-3xl animate-glow-shift" animate={{ y: [0, -18, 0], x: [0, 10, 0], scale: [1, 1.08, 1] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute right-[-8rem] top-20 h-72 w-72 rounded-full bg-terra/18 blur-3xl animate-glow-shift" animate={{ y: [0, 22, 0], x: [0, -8, 0], scale: [1, 1.1, 1] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute bottom-[-8rem] left-1/4 h-[26rem] w-[26rem] rounded-full bg-forest/22 blur-3xl animate-glow-shift" animate={{ y: [0, -14, 0], x: [0, 14, 0], scale: [1, 1.06, 1] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} />
      </div>

      <header className="sticky top-0 z-50 border-b border-mint/10 bg-[rgba(7,16,12,0.78)] backdrop-blur-2xl">
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3 font-semibold tracking-tight text-cream">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[linear-gradient(135deg,#c96f4a,#18372b)] text-sm font-black text-cream shadow-glow">V</span>
            <span className="text-lg">Verdant Flow</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-cream/72 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-mint">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a href="#contact" className="primary-btn">Join the mission</a>
          </div>

          <button type="button" className="grid h-11 w-11 place-items-center rounded-2xl border border-mint/16 bg-[#0b1712] text-cream md:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation menu" aria-expanded={menuOpen}>
            <span className="text-xl leading-none">{menuOpen ? "x" : "≡"}</span>
          </button>
        </div>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div className="relative z-50 border-t border-mint/10 bg-[linear-gradient(180deg,rgba(8,17,13,0.99),rgba(8,17,13,0.94))] shadow-[0_24px_60px_rgba(8,18,14,0.24)] md:hidden" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
              <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="rounded-2xl border border-mint/12 bg-[#0f1f18] px-4 py-3 text-sm font-semibold text-cream shadow-[0_8px_24px_rgba(8,18,14,0.18)]">
                    {link.label}
                  </a>
                ))}
                <a href="#contact" className="primary-btn w-full" onClick={() => setMenuOpen(false)}>
                  Join the mission
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <main id="top">
        <section className="relative w-full overflow-hidden px-4 py-10 sm:px-6 md:py-16 lg:px-8">
          <div className="pointer-events-none absolute inset-x-[-8%] top-8 h-[36rem] rounded-[52px] bg-[radial-gradient(circle_at_10%_15%,rgba(143,175,155,0.22),transparent_24%),radial-gradient(circle_at_85%_10%,rgba(201,111,74,0.18),transparent_20%),linear-gradient(180deg,rgba(8,17,13,0.8),rgba(11,23,18,0.12))] blur-2xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
            <motion.div className="relative z-10" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}>
              <motion.div className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
                Editorial eco branding
              </motion.div>

              <motion.h1 className="mt-6 max-w-2xl font-display text-4xl leading-[0.9] tracking-tight sm:text-5xl md:text-6xl lg:text-[5.6rem]" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }}>
                <span className="gradient-text">Make sustainability</span>
                <span className="block text-cream">feel unmistakably premium.</span>
              </motion.h1>

              <motion.p className="mt-6 max-w-2xl text-lg leading-8 text-cream/72 md:text-xl" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.18 }}>
                Verdant Flow is now designed like a magazine cover: sharper type, deeper contrast, and a visual rhythm that feels considered instead of casual.
              </motion.p>

              <motion.div className="mt-8 flex flex-wrap gap-4" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.26 }}>
                <a href="#contact" className="primary-btn">Start your eco journey</a>
                <a href="#features" className="secondary-btn">See the system</a>
              </motion.div>

              <motion.div className="mt-8 grid gap-3 sm:grid-cols-3" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.34 }}>
                {["Statement typography", "Cinematic contrast", "Responsive by design"].map((item) => (
                  <span key={item} className="soft-panel px-4 py-3 text-sm text-cream/86">{item}</span>
                ))}
              </motion.div>
            </motion.div>

            <Reveal delay={0.08}>
              <motion.div className="hero-panel relative overflow-hidden p-5 md:p-6" style={{ y: heroDrift }} whileHover={{ y: -6, rotate: 0.25, scale: 1.01 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(168,208,191,0.14),transparent_26%),radial-gradient(circle_at_80%_16%,rgba(201,111,74,0.14),transparent_20%),linear-gradient(180deg,rgba(7,16,12,0.18),rgba(7,16,12,0.62))]" />
                <div className="relative overflow-hidden rounded-[30px] border border-mint/10 bg-[linear-gradient(180deg,rgba(16,32,25,0.96),rgba(8,17,13,0.98))] p-5 md:p-6">
                  <div className="absolute right-[-3rem] top-[-4rem] h-44 w-44 rounded-full bg-terra/28 blur-3xl" />
                  <div className="absolute left-[-4rem] bottom-[-4rem] h-48 w-48 rounded-full bg-mint/22 blur-3xl" />

                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="label-line">Live impact frame</div>
                      <div className="mt-2 text-sm text-cream/68">A cleaner visual system for conscious brands.</div>
                    </div>
                    <span className="eyebrow border-mint/14 bg-[#0b1712]">2026</span>
                  </div>

                  <div className="mt-8 grid place-items-center">
                    <div className="relative grid h-52 w-52 place-items-center rounded-full bg-[conic-gradient(from_210deg,#18372b_0_58%,#a8d0bf_58%_77%,#c96f4a_77%_100%)] p-4 shadow-glow">
                      <motion.div className="absolute inset-[-0.65rem] rounded-full border border-mint/12" animate={{ scale: [1, 1.08, 1], opacity: [0.45, 1, 0.45] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} />
                      <div className="grid h-full w-full place-items-center rounded-full bg-[#0b1712]/92 text-center">
                        <div>
                          <div className="font-display text-6xl leading-none text-cream">
                            <CountUp value={82} suffix="%" />
                          </div>
                          <div className="mt-2 text-xs uppercase tracking-[0.24em] text-cream/54">cleaner signal</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {heroStats.map((stat) => (
                      <motion.div key={stat.label} className="soft-panel p-4" whileHover={{ y: -4, scale: 1.01 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
                        <div className="font-display text-3xl leading-none text-mint">
                          <CountUp value={stat.value} suffix={stat.suffix} />
                        </div>
                        <p className="mt-2 text-sm leading-6 text-cream/74">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </section>

        <MarqueeRow />

        <section className="relative w-full px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <motion.div className="pointer-events-none absolute left-0 top-0 h-48 w-48 rounded-full bg-mint/14 blur-3xl" animate={{ scale: [1, 1.14, 1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
          <Reveal>
            <SectionHeading eyebrow="Tech imagery" title="Real-feeling product scenes that make the brand feel tangible." copy="These visuals are built as cinematic device and hardware compositions, so the page gets the grounded tech energy you asked for without depending on external files." />
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
            <motion.article className="group relative min-h-[420px] overflow-hidden rounded-[36px] shadow-glow md:min-h-[520px]" whileHover={{ y: -8, scale: 1.01 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                <img src={techScenes[0].src} alt={techScenes[0].title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,16,12,0.08),rgba(7,16,12,0.64))]" />
                <div className="absolute inset-auto bottom-5 left-5 right-5 rounded-[24px] border border-mint/14 bg-[#07100c]/72 p-5 text-cream backdrop-blur">
                  <div className="label-line">{techScenes[0].title}</div>
                  <p className="mt-2 max-w-xl text-sm leading-7 text-cream/84">{techScenes[0].caption}</p>
                </div>
              </motion.article>
            </Reveal>

            <div className="grid gap-4">
              {techScenes.slice(1).map((scene, index) => (
                <Reveal key={scene.title} delay={index * 0.06}>
                  <motion.article className="group relative min-h-[220px] overflow-hidden rounded-[34px] shadow-glow md:min-h-[248px]" whileHover={{ y: -6, scale: 1.01 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                    <img src={scene.src} alt={scene.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,16,12,0.06),rgba(7,16,12,0.64))]" />
                    <div className="absolute inset-auto bottom-4 left-4 right-4 rounded-[22px] border border-mint/14 bg-[#07100c]/72 p-4 text-cream backdrop-blur">
                      <div className="font-semibold">{scene.title}</div>
                      <p className="mt-1 text-sm text-cream/84">{scene.caption}</p>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="impact" className="relative w-full px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <motion.div className="pointer-events-none absolute -right-8 top-8 h-28 w-28 rounded-full bg-mint/20 blur-3xl" animate={{ y: [0, -14, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <div>
                <div className="eyebrow">Impact</div>
                <h2 className="section-title mt-5">The numbers feel sharper when the system feels deliberate.</h2>
                <p className="section-copy">The redesign turns proof into part of the experience, so the value reads immediately instead of waiting for the user to hunt for it.</p>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {metrics.map((metric, index) => (
                <Reveal key={metric.label} delay={index * 0.05}>
                  <motion.div className="glass-panel h-full p-6" whileHover={{ y: -6, scale: 1.01 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
                    <div className="font-display text-5xl leading-none text-cream">
                      <CountUp value={metric.value} suffix={metric.suffix} />
                    </div>
                    <p className="mt-3 text-sm leading-7 text-cream/76">{metric.label}</p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="relative w-full px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <motion.div className="pointer-events-none absolute left-[-4rem] top-16 h-44 w-44 rounded-full bg-terra/18 blur-3xl" animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.8, 0.45] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} />
          <Reveal>
            <SectionHeading eyebrow="Features" title="A more editorial system with stronger shape, contrast, and cadence." copy="The page now feels composed rather than assembled, which is the easiest way to make a landing page feel expensive and memorable." />
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.06}>
                <motion.article className={cx("glass-panel h-full p-6", index === 1 && "accent-panel")} whileHover={{ y: -10, rotate: index % 2 === 0 ? -0.6 : 0.6, scale: 1.02 }} transition={{ type: "spring", stiffness: 220, damping: 16 }}>
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cream/8 font-black text-mint">{feature.icon}</div>
                  <h3 className="font-semibold text-cream">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-cream/74">{feature.copy}</p>
                </motion.article>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <motion.article className="light-panel h-full p-6 md:p-8" whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                <div className="label-line">Manifesto</div>
                <h3 className="mt-5 font-display text-4xl leading-[0.92] text-ink md:text-5xl">Designing for a cleaner tomorrow should feel inspiring, not generic.</h3>
                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-700">
                  The goal is simple: keep the sustainability message credible, but give it the kind of visual identity people remember after they leave.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {["Ethical sourcing", "Low-waste design", "Renewable energy", "Long-lasting quality"].map((item) => (
                    <span key={item} className="rounded-full border border-forest/10 bg-[#efe4d2] px-4 py-2 text-sm text-forest">{item}</span>
                  ))}
                </div>
              </motion.article>
            </Reveal>

            <Reveal delay={0.08}>
              <motion.article className="glass-panel h-full overflow-hidden p-0" whileHover={{ y: -8, scale: 1.01 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                <div className="relative min-h-[340px] bg-[linear-gradient(145deg,rgba(10,20,15,0.98),rgba(20,42,33,0.94))] p-6 md:p-8">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(168,208,191,0.18),transparent_24%),radial-gradient(circle_at_78%_18%,rgba(201,111,74,0.16),transparent_20%),radial-gradient(circle_at_82%_82%,rgba(255,255,255,0.06),transparent_18%)]" />
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div>
                      <div className="eyebrow border-mint/20 bg-[#0b1712] text-mint">Trust signal</div>
                      <p className="mt-6 max-w-md font-display text-4xl leading-tight md:text-5xl">Built to feel confident, modern, and impossible to ignore.</p>
                    </div>
                    <div className="mt-10 rounded-[24px] border border-mint/14 bg-[#0b1712]/66 p-4 backdrop-blur">
                      <p className="text-sm leading-7 text-cream/88">When the typography, spacing, and motion all point in the same direction, the brand suddenly feels much more expensive.</p>
                    </div>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          </div>
        </section>

        <section id="process" className="relative w-full px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <motion.div className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-mint/15 blur-3xl" animate={{ y: [0, 20, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
          <Reveal>
            <SectionHeading eyebrow="Process" title="A simpler journey, but with more character in the way it unfolds." copy="The structure still converts, but the presentation now has enough rhythm to feel designed instead of default." />
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <div className="grid gap-4">
              {processSteps.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.06}>
                  <motion.div className="glass-panel flex gap-4 p-5 md:p-6" whileHover={{ x: 4, scale: 1.01 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#c96f4a,#18372b)] text-sm font-black text-cream shadow-glow">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <h3 className="font-semibold text-cream">{step.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-cream/74">{step.copy}</p>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.08}>
              <motion.div className="light-panel h-full overflow-hidden p-6 md:p-8" whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                <div className="grid h-full gap-5 rounded-[28px] bg-[linear-gradient(180deg,rgba(239,231,216,0.94),rgba(223,232,219,0.9))] p-5 md:p-6">
                  <div>
                    <div className="label-line text-forest/70">How it works</div>
                    <h3 className="mt-4 font-display text-4xl leading-[0.95] text-ink">The experience should feel calm, premium, and easy to follow.</h3>
                  </div>
                  <div className="grid gap-3">
                    {["Hero section with a bold promise and direct CTA.", "Impact stats that prove the brand is doing the work.", "Cards and testimonials that make the value concrete.", "Final contact, newsletter, and mailing CTA for conversion."].map((item) => (
                      <div key={item} className="rounded-2xl border border-forest/8 bg-[#f4ebdc] px-4 py-3 text-sm text-slate-700">{item}</div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </section>

        <section id="stories" className="relative w-full px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <motion.div className="pointer-events-none absolute left-1/3 top-20 h-28 w-28 rounded-full bg-terra/20 blur-3xl" animate={{ scale: [1, 1.16, 1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
          <Reveal>
            <SectionHeading eyebrow="Stories" title="Proof that the new direction feels as good as it looks." />
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.06}>
                <motion.article className="glass-panel flex h-full flex-col gap-5 p-6" whileHover={{ y: -8, scale: 1.01 }} transition={{ type: "spring", stiffness: 200, damping: 18 }}>
                  <p className="text-base leading-8 text-cream">"{item.quote}"</p>
                  <div className="mt-auto flex items-center gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,#c96f4a,#18372b)] text-sm font-black text-cream">{item.initials}</div>
                    <div>
                      <div className="font-semibold text-cream">{item.name}</div>
                      <div className="text-sm text-cream/62">{item.role}</div>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="relative w-full px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <motion.div className="pointer-events-none absolute right-[-2rem] bottom-16 h-52 w-52 rounded-full bg-mint/18 blur-3xl" animate={{ y: [0, -18, 0] }} transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }} />
          <Reveal>
            <SectionHeading eyebrow="Showcase" title="A mood board that feels more like a brand world than a layout." copy="The gallery now acts like a design proof panel, showing how the system can move between dark, light, and textured surfaces without losing the voice." />
          </Reveal>

          <div className="mt-10 grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <motion.article className="relative min-h-[280px] overflow-hidden rounded-[36px] shadow-glow md:min-h-[360px]" whileHover={{ y: -8, scale: 1.01 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                <div className={cx("absolute inset-0", galleryCards[0].className)} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,16,12,0.12),rgba(7,16,12,0.62))]" />
                <div className="absolute inset-auto bottom-5 left-5 right-5 rounded-[24px] border border-mint/14 bg-[#07100c]/72 p-5 text-cream backdrop-blur">
                  <div className="font-semibold">{galleryCards[0].title}</div>
                  <p className="mt-2 text-sm leading-7 text-cream/84">{galleryCards[0].copy}</p>
                </div>
              </motion.article>
            </Reveal>

            <div className="grid gap-4">
              {galleryCards.slice(1).map((card, index) => (
                <Reveal key={card.title} delay={index * 0.06}>
                  <motion.article className="relative min-h-[172px] overflow-hidden rounded-[32px] shadow-glow" whileHover={{ y: -6, scale: 1.01 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                    <div className={cx("absolute inset-0", card.className)} />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,16,12,0.12),rgba(7,16,12,0.56))]" />
                    <div className="absolute inset-auto bottom-4 left-4 right-4 rounded-[22px] border border-mint/14 bg-[#07100c]/72 p-4 text-cream backdrop-blur">
                      <div className="font-semibold">{card.title}</div>
                      <p className="mt-1 text-sm text-cream/84">{card.copy}</p>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="w-full px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <Reveal>
            <SectionHeading eyebrow="Contact" title="Turn the new energy into a real conversation." copy="The final section keeps the conversion path simple, but the presentation is now much more on-brand." />
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <ContactForm />
            <NewsletterCard />
          </div>
        </section>

        <section className="w-full px-4 py-6 sm:px-6 md:pb-24 md:pt-10 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[36px] bg-[linear-gradient(135deg,rgba(7,16,12,0.98),rgba(20,42,33,0.92))] p-8 text-cream shadow-glow md:p-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,111,74,0.22),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(143,175,155,0.22),transparent_24%)]" />
              <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <div className="eyebrow border-mint/18 bg-[#0b1712] text-mint">Final call to action</div>
                  <h3 className="mt-5 max-w-xl font-display text-4xl leading-tight md:text-5xl">Start making a greener choice with a page that feels like a brand.</h3>
                  <p className="mt-4 max-w-2xl text-base leading-8 text-cream/84">This direction gives the site a stronger signature, so the sustainability story feels more premium and far less casual.</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a href="#top" className="rounded-full bg-[#c96f4a] px-6 py-3 text-sm font-bold text-cream shadow-[0_18px_36px_rgba(17,28,22,0.18)] transition hover:-translate-y-0.5">Back to top</a>
                  <a href="mailto:hello@verdantflow.studio?subject=Eco%20Landing%20Page%20Inquiry" className="rounded-full border border-mint/16 bg-[#0b1712]/70 px-6 py-3 text-sm font-bold text-cream transition hover:-translate-y-0.5 hover:bg-[#1f4d3a]/80">Talk to us</a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-mint/10 py-8">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-4 px-4 md:flex-row md:items-center md:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 font-semibold text-cream">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[linear-gradient(135deg,#c96f4a,#18372b)] text-sm font-black text-cream shadow-glow">V</span>
            <span>Verdant Flow</span>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-cream/68">
            <a href="#impact" className="transition hover:text-mint">Impact</a>
            <a href="#features" className="transition hover:text-mint">Features</a>
            <a href="#process" className="transition hover:text-mint">Process</a>
            <a href="#contact" className="transition hover:text-mint">Contact</a>
          </div>
          <div className="text-sm text-cream/48">Built for sustainable brands with a stronger point of view.</div>
        </div>
      </footer>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const updateField = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <motion.form onSubmit={submit} className="glass-panel p-6 md:p-8" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.7 }} whileHover={{ y: -4 }}>
      <div className="mb-6">
        <div className="eyebrow">Contact</div>
        <h3 className="mt-4 font-display text-3xl leading-none text-cream">Tell us about your eco project.</h3>
        <p className="mt-4 text-sm leading-7 text-cream/72">Use this form to start a conversation about branding, product launches, or sustainability-first web design.</p>
      </div>

      <div className="grid gap-4">
        <input className="input-field" placeholder="Your name" value={form.name} onChange={updateField("name")} aria-label="Your name" required />
        <input className="input-field" placeholder="Email address" type="email" value={form.email} onChange={updateField("email")} aria-label="Email address" required />
        <textarea className="input-field min-h-36 resize-none" placeholder="What are you building?" value={form.message} onChange={updateField("message")} aria-label="Project message" required />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="submit" className="primary-btn">Send inquiry</button>
        <a className="secondary-btn" href="mailto:hello@verdantflow.studio?subject=Eco%20Landing%20Page%20Inquiry">Email instead</a>
      </div>

      <p className="mt-4 text-sm text-mint">{status === "sent" ? "Welcome aboard. You are on the list." : "We usually reply within 1 business day."}</p>
    </motion.form>
  );
}

function NewsletterCard() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const submit = (event) => {
    event.preventDefault();
    setStatus("sent");
    setEmail("");
  };

  return (
    <motion.div className="glass-panel p-6 md:p-8" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.7, delay: 0.08 }} whileHover={{ y: -4 }}>
      <div className="mb-6">
        <div className="eyebrow">Newsletter</div>
        <h3 className="mt-4 font-display text-3xl leading-none text-cream">Get eco design ideas and launch notes.</h3>
        <p className="mt-4 text-sm leading-7 text-cream/72">Share updates, impact milestones, and product stories with a lightweight sign-up experience.</p>
      </div>

      <form onSubmit={submit} className="grid gap-4">
        <input className="input-field" type="email" placeholder="Email address" value={email} onChange={(event) => setEmail(event.target.value)} aria-label="Newsletter email" required />
        <button type="submit" className="primary-btn">Join newsletter</button>
      </form>

      <p className="mt-4 text-sm text-mint">{status === "sent" ? "Welcome aboard. You are on the list." : "Monthly updates, no noise."}</p>
    </motion.div>
  );
}

export default App;
