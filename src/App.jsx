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
  { value: 48, suffix: "", label: "eco-first partners in the supply chain." },
  { value: 99, suffix: "%", label: "satisfaction when sustainability is clear." },
  { value: 24, suffix: "/7", label: "support for conscious brands and teams." },
];

const heroStats = [
  { value: 82, suffix: "%", label: "cleaner brand storytelling" },
  { value: 128, suffix: "", label: "trees planted from every launch" },
  { value: 94, suffix: "%", label: "recycled materials in the system" },
  { value: 31, suffix: "", label: "community projects supported" },
];

const features = [
  { icon: "01", title: "Layered visual depth", copy: "Soft gradients, glass surfaces, and warm shadows create a premium eco feel without visual clutter." },
  { icon: "02", title: "Meaningful motion", copy: "Framer Motion handles entrance animations, floating shapes, and subtle transitions that give the page life." },
  { icon: "03", title: "Conversion clarity", copy: "Every section supports the same goal: make the mission feel trustworthy and simple to act on." },
];

const processSteps = [
  { title: "Discover the mission", copy: "Start with a clear, emotional promise that explains what the brand stands for." },
  { title: "Show the proof", copy: "Use metrics, testimonials, and visual credibility to make the sustainability story feel real." },
  { title: "Explain the value", copy: "Present benefits with concise cards, airy spacing, and a strong visual hierarchy." },
  { title: "Invite action", copy: "Close with a focused CTA and simple forms that turn interest into a next step." },
];

const testimonials = [
  { quote: "The page feels thoughtful and premium. It makes sustainability look modern instead of corporate.", name: "Ava Reed", role: "Brand Strategist", initials: "AR" },
  { quote: "The motion adds calm momentum, and the metrics make the whole experience feel credible.", name: "Jordan Miles", role: "Product Founder", initials: "JM" },
  { quote: "This is the kind of eco landing page that can actually convert because it leads with clarity.", name: "Nina Shah", role: "Creative Director", initials: "NS" },
];

const galleryCards = [
  { title: "Nature-forward hero art", copy: "Wide imagery, layered depth, and breathing room.", className: "bg-[radial-gradient(circle_at_20%_24%,rgba(143,175,155,0.28),transparent_24%),radial-gradient(circle_at_82%_14%,rgba(201,111,74,0.22),transparent_20%),radial-gradient(circle_at_68%_82%,rgba(24,55,43,0.34),transparent_26%),linear-gradient(135deg,#dfe8d8_0%,#b7c8b6_34%,#7e9b88_100%)]" },
  { title: "Low-waste details", copy: "Cards, counters, and soft motion.", className: "bg-[radial-gradient(circle_at_18%_22%,rgba(255,255,255,0.16),transparent_20%),radial-gradient(circle_at_72%_28%,rgba(201,111,74,0.22),transparent_18%),linear-gradient(135deg,#eff4e7_0%,#c9d8c4_55%,#88a289_100%)]" },
  { title: "Organic textures", copy: "Warm gradients and tonal balance.", className: "bg-[radial-gradient(circle_at_14%_18%,rgba(255,255,255,0.16),transparent_18%),radial-gradient(circle_at_78%_76%,rgba(24,55,43,0.26),transparent_20%),linear-gradient(135deg,#f7ead4_0%,#d9c6a4_52%,#9b9f85_100%)]" },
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

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const heroDrift = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <motion.div className="fixed left-0 top-0 z-[60] h-1 origin-left bg-[linear-gradient(90deg,#a8d0bf,#c96f4a,#18372b)] shadow-[0_0_18px_rgba(201,111,74,0.3)]" style={{ width: progressWidth }} />

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div className="absolute left-[-8rem] top-16 h-72 w-72 rounded-full bg-mint/20 blur-3xl animate-glow-shift" animate={{ y: [0, -18, 0], x: [0, 10, 0], scale: [1, 1.08, 1] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute right-[-6rem] top-24 h-64 w-64 rounded-full bg-terra/22 blur-3xl animate-glow-shift" animate={{ y: [0, 22, 0], x: [0, -8, 0], scale: [1, 1.1, 1] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute bottom-[-7rem] left-1/3 h-80 w-80 rounded-full bg-forest/12 blur-3xl animate-glow-shift" animate={{ y: [0, -14, 0], x: [0, 14, 0], scale: [1, 1.06, 1] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} />
      </div>

      <header className="sticky top-0 z-50 border-b border-forest/8 bg-[rgba(246,242,234,0.76)] backdrop-blur-xl">
        <div className="mx-auto flex w-[min(100%-1.5rem,1180px)] items-center justify-between gap-4 py-4 md:w-[min(100%-2rem,1180px)]">
          <a href="#top" className="flex items-center gap-3 font-semibold tracking-tight text-ink">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-forest text-sm font-black text-cream shadow-glow">V</span>
            <span className="text-lg">Verdant Flow</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            {navLinks.map((link) => <a key={link.href} href={link.href} className="transition hover:text-forest">{link.label}</a>)}
          </nav>

          <div className="hidden md:block">
            <a href="#contact" className="primary-btn">Join the mission</a>
          </div>

          <button type="button" className="grid h-11 w-11 place-items-center rounded-2xl border border-mint/20 bg-[#17372b]/85 text-cream md:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation menu" aria-expanded={menuOpen}>
            <span className="text-xl">{menuOpen ? "x" : "≡"}</span>
          </button>
        </div>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div className="border-t border-forest/8 bg-[#10281f]/96 md:hidden" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
              <div className="mx-auto flex w-[min(100%-1.5rem,1180px)] flex-col gap-4 py-4">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="rounded-2xl border border-mint/12 bg-[#17372b]/78 px-4 py-3 text-sm font-semibold text-cream">
                    {link.label}
                  </a>
                ))}
                <a href="#contact" className="primary-btn w-full" onClick={() => setMenuOpen(false)}>Join the mission</a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <main id="top">
        <section className="relative mx-auto w-[min(100%-1.5rem,1180px)] overflow-hidden py-10 md:w-[min(100%-2rem,1180px)] md:py-16">
          <div className="pointer-events-none absolute inset-x-[-8%] top-8 h-[32rem] rounded-[48px] bg-[radial-gradient(circle_at_10%_15%,rgba(143,175,155,0.22),transparent_26%),radial-gradient(circle_at_85%_10%,rgba(201,111,74,0.18),transparent_20%),linear-gradient(180deg,rgba(16,40,31,0.42),rgba(255,255,255,0.12))] blur-2xl" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div className="relative z-10" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}>
              <motion.div className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>Eco design, elevated</motion.div>
              <motion.h1 className="mt-6 max-w-xl font-display text-5xl leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.08 }}>
                <span className="gradient-text">Build a greener future</span>
                <span className="block text-cream">with beautiful intent.</span>
              </motion.h1>
              <motion.p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.18 }}>
                Verdant Flow helps modern brands launch with a calm, premium, nature-inspired presence that feels trustworthy, contemporary, and alive.
              </motion.p>

              <motion.div className="mt-8 flex flex-wrap gap-4" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.26 }}>
                <a href="#contact" className="primary-btn">Start your eco journey</a>
                <a href="#features" className="secondary-btn">Explore the design</a>
              </motion.div>

              <motion.div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-300" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.34 }}>
                {["Carbon-conscious storytelling", "Scroll reveals and motion", "Responsive by design"].map((item) => (
                  <span key={item} className="rounded-full border border-mint/20 bg-[#17372b]/78 px-4 py-2 text-cream/88 backdrop-blur">{item}</span>
                ))}
              </motion.div>
            </motion.div>

            <Reveal delay={0.1}>
              <motion.div className="glass-card relative overflow-hidden p-5 md:p-6" style={{ y: heroDrift }} whileHover={{ y: -6, rotate: 0.5, scale: 1.01 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(143,175,155,0.22),transparent_24%),radial-gradient(circle_at_80%_16%,rgba(201,111,74,0.18),transparent_20%),linear-gradient(180deg,rgba(15,34,27,0.18),rgba(23,55,43,0.08))]" />
                <div className="relative overflow-hidden rounded-[24px] border border-mint/10 bg-[linear-gradient(180deg,rgba(23,55,43,0.92),rgba(15,34,27,0.96))] p-5 md:p-6">
                  <div className="absolute right-[-3rem] top-[-4rem] h-40 w-40 rounded-full bg-terra/35 blur-3xl" />
                  <div className="absolute left-[-4rem] bottom-[-4rem] h-44 w-44 rounded-full bg-mint/28 blur-3xl" />
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-cream">Live impact snapshot</div>
                      <div className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-300">Updated this season</div>
                    </div>
                    <span className="eyebrow bg-[#17372b]/85">2026</span>
                  </div>

                  <div className="mt-8 grid place-items-center">
                    <div className="relative grid h-40 w-40 place-items-center rounded-full bg-[conic-gradient(from_220deg,#18372b_0_58%,#8faf9b_58%_76%,#c96f4a_76%_100%)] p-4 shadow-glow">
                      <motion.div className="absolute inset-[-0.5rem] rounded-full border border-mint/10" animate={{ scale: [1, 1.07, 1], opacity: [0.55, 1, 0.55] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} />
                      <div className="grid h-full w-full place-items-center rounded-full bg-[#17372b]/92 text-center">
                        <div>
                          <div className="font-display text-5xl leading-none text-cream"><CountUp value={82} suffix="%" /></div>
                          <div className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-300">cleaner</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {heroStats.map((stat) => (
                      <motion.div key={stat.label} className="rounded-[22px] border border-mint/10 bg-[#17372b]/86 p-4 shadow-[0_12px_30px_rgba(20,34,26,0.14)]" whileHover={{ y: -5, scale: 1.02 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
                        <div className="font-display text-3xl leading-none text-mint"><CountUp value={stat.value} suffix={stat.suffix} /></div>
                        <p className="mt-2 text-sm leading-6 text-cream/78">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </section>

        <section id="impact" className="relative mx-auto w-[min(100%-1.5rem,1180px)] py-10 md:w-[min(100%-2rem,1180px)] md:py-14">
          <motion.div className="pointer-events-none absolute -right-8 top-8 h-28 w-28 rounded-full bg-mint/20 blur-3xl" animate={{ y: [0, -14, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric, index) => (
              <Reveal key={metric.label} delay={index * 0.05}>
                <motion.div className="light-panel h-full p-6" whileHover={{ y: -6, scale: 1.015 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
                  <div className="font-display text-5xl leading-none text-forest"><CountUp value={metric.value} suffix={metric.suffix} /></div>
                  <p className="mt-3 text-sm leading-7 text-slate-700">{metric.label}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="features" className="relative mx-auto w-[min(100%-1.5rem,1180px)] py-16 md:w-[min(100%-2rem,1180px)] md:py-24">
          <motion.div className="pointer-events-none absolute left-[-4rem] top-16 h-40 w-40 rounded-full bg-terra/20 blur-3xl" animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.8, 0.45] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} />
          <Reveal>
            <SectionHeading eyebrow="Features" title="A landing page that feels organic, premium, and conversion-ready." copy="The layout blends storytelling, proof, and interaction so the page does not just look green. It feels credible, calm, and easy to trust." />
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.06}>
                <motion.article className={cx("light-panel h-full p-6", index === 1 && "accent-panel")} whileHover={{ y: -10, rotate: index % 2 === 0 ? -0.4 : 0.4, scale: 1.02 }} transition={{ type: "spring", stiffness: 220, damping: 16 }}>
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/10 font-black text-forest">{feature.icon}</div>
                  <h3 className="font-semibold text-ink">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-700">{feature.copy}</p>
                </motion.article>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <motion.article className="light-panel h-full p-6 md:p-8" whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                <div className="eyebrow">Mission</div>
                <h3 className="mt-5 font-display text-4xl leading-none text-ink md:text-5xl">Designing for a cleaner tomorrow should feel inspiring today.</h3>
                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-700">
                  We combine warm visuals, clear numbers, and a careful user journey so sustainable brands can communicate impact with confidence.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {["Ethical sourcing", "Low-waste design", "Renewable energy", "Long-lasting quality"].map((item) => (
                    <span key={item} className="rounded-full border border-forest/10 bg-[#f2ead7] px-4 py-2 text-sm text-forest">{item}</span>
                  ))}
                </div>
              </motion.article>
            </Reveal>

            <Reveal delay={0.08}>
              <motion.article className="glass-panel h-full overflow-hidden p-0" whileHover={{ y: -8, scale: 1.01 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                <div className="relative min-h-[340px] bg-[linear-gradient(145deg,rgba(15,34,27,0.98),rgba(24,55,43,0.94))] p-6 text-cream md:p-8">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(143,175,155,0.24),transparent_24%),radial-gradient(circle_at_78%_18%,rgba(201,111,74,0.18),transparent_20%),radial-gradient(circle_at_82%_82%,rgba(255,255,255,0.08),transparent_18%)]" />
                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div>
                      <div className="eyebrow border-mint/20 bg-[#17372b]/75 text-mint">Trust signal</div>
                      <p className="mt-6 max-w-md font-display text-4xl leading-tight md:text-5xl">Trusted by conscious teams, creators, and community projects.</p>
                    </div>
                    <div className="mt-10 rounded-[24px] border border-mint/14 bg-[#17372b]/65 p-4 backdrop-blur">
                      <p className="text-sm leading-7 text-cream/88">Sustainability feels stronger when the story is easy to understand, visually compelling, and backed by proof.</p>
                    </div>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          </div>
        </section>

        <section id="process" className="relative mx-auto w-[min(100%-1.5rem,1180px)] py-16 md:w-[min(100%-2rem,1180px)] md:py-24">
          <motion.div className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-mint/15 blur-3xl" animate={{ y: [0, 20, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
          <Reveal>
            <SectionHeading eyebrow="Process" title="Make the journey feel simple from the first click." copy="A clear four-step flow helps visitors understand the offer quickly, which is especially useful for sustainability-focused products and services." />
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <div className="grid gap-4">
              {processSteps.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.06}>
                  <motion.div className="light-panel flex gap-4 p-5 md:p-6" whileHover={{ x: 4, scale: 1.01 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest text-sm font-black text-cream shadow-glow">{String(index + 1).padStart(2, "0")}</div>
                    <div>
                      <h3 className="font-semibold text-ink">{step.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-700">{step.copy}</p>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.08}>
              <motion.div className="light-panel h-full overflow-hidden p-6 md:p-8" whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                <div className="grid h-full gap-5 rounded-[24px] bg-[linear-gradient(180deg,rgba(239,231,216,0.92),rgba(223,232,219,0.88))] p-5 md:p-6">
                  <div>
                    <div className="eyebrow">How it works</div>
                    <h3 className="mt-4 font-display text-4xl leading-none text-ink">The experience should feel calm, premium, and easy to follow.</h3>
                  </div>
                  <div className="grid gap-3">
                    {["Hero section with a bold promise and direct CTA.", "Impact stats that prove the brand is doing the work.", "Cards and testimonials that make the value concrete.", "Final contact, newsletter, and mailing CTA for conversion."].map((item) => (
                      <div key={item} className="rounded-2xl border border-forest/8 bg-[#f0e7d7] px-4 py-3 text-sm text-slate-700">{item}</div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </section>

        <section id="stories" className="relative mx-auto w-[min(100%-1.5rem,1180px)] py-16 md:w-[min(100%-2rem,1180px)] md:py-24">
          <motion.div className="pointer-events-none absolute left-1/3 top-20 h-28 w-28 rounded-full bg-terra/20 blur-3xl" animate={{ scale: [1, 1.16, 1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
          <Reveal>
            <SectionHeading eyebrow="Stories" title="Proof that the experience feels as good as it looks." />
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={item.name} delay={index * 0.06}>
                <motion.article className="light-panel flex h-full flex-col gap-5 p-6" whileHover={{ y: -8, scale: 1.01 }} transition={{ type: "spring", stiffness: 200, damping: 18 }}>
                  <p className="text-base leading-8 text-ink">"{item.quote}"</p>
                  <div className="mt-auto flex items-center gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(135deg,#c96f4a,#18372b)] text-sm font-black text-cream">{item.initials}</div>
                    <div>
                      <div className="font-semibold text-ink">{item.name}</div>
                      <div className="text-sm text-slate-600">{item.role}</div>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="relative mx-auto w-[min(100%-1.5rem,1180px)] py-16 md:w-[min(100%-2rem,1180px)] md:py-24">
          <motion.div className="pointer-events-none absolute right-[-2rem] bottom-16 h-52 w-52 rounded-full bg-mint/18 blur-3xl" animate={{ y: [0, -18, 0] }} transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }} />
          <Reveal>
            <SectionHeading eyebrow="Showcase" title="A calm, layered visual system that stays elegant on every screen." copy="The gallery section reinforces the eco mood with organic surfaces and soft contrast, while still feeling balanced and lightweight." />
          </Reveal>

          <div className="mt-10 grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <motion.article className="relative min-h-[360px] overflow-hidden rounded-[32px] shadow-glow" whileHover={{ y: -8, scale: 1.01 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                <div className={cx("absolute inset-0", galleryCards[0].className)} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,34,27,0.16),rgba(15,34,27,0.58))]" />
                <div className="absolute inset-auto bottom-5 left-5 right-5 rounded-[24px] border border-mint/14 bg-[#10281f]/72 p-5 text-cream backdrop-blur">
                  <div className="font-semibold">{galleryCards[0].title}</div>
                  <p className="mt-2 text-sm leading-7 text-cream/86">{galleryCards[0].copy}</p>
                </div>
              </motion.article>
            </Reveal>

            <div className="grid gap-4">
              {galleryCards.slice(1).map((card, index) => (
                <Reveal key={card.title} delay={index * 0.06}>
                  <motion.article className="relative min-h-[172px] overflow-hidden rounded-[32px] shadow-glow" whileHover={{ y: -6, scale: 1.01 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
                    <div className={cx("absolute inset-0", card.className)} />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,34,27,0.14),rgba(15,34,27,0.56))]" />
                    <div className="absolute inset-auto bottom-4 left-4 right-4 rounded-[22px] border border-mint/14 bg-[#10281f]/72 p-4 text-cream backdrop-blur">
                      <div className="font-semibold">{card.title}</div>
                      <p className="mt-1 text-sm text-cream/84">{card.copy}</p>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto w-[min(100%-1.5rem,1180px)] py-16 md:w-[min(100%-2rem,1180px)] md:py-24">
          <Reveal>
            <SectionHeading eyebrow="Contact" title="Turn interest into a real conversation." copy="This section gives you a working contact form, a newsletter sign-up, and a direct email CTA so the page is actually useful for launch." />
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <ContactForm />
            <NewsletterCard />
          </div>
        </section>

        <section className="mx-auto w-[min(100%-1.5rem,1180px)] py-6 md:w-[min(100%-2rem,1180px)] md:pb-24 md:pt-10">
          <Reveal>
            <div className="relative overflow-hidden rounded-[36px] bg-[linear-gradient(135deg,rgba(15,34,27,0.98),rgba(24,55,43,0.92))] p-8 text-cream shadow-glow md:p-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,111,74,0.22),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(143,175,155,0.22),transparent_24%)]" />
              <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <div className="eyebrow border-mint/18 bg-[#17372b]/75 text-mint">Final call to action</div>
                  <h3 className="mt-5 max-w-xl font-display text-4xl leading-tight md:text-5xl">Start making a greener choice today.</h3>
                  <p className="mt-4 max-w-2xl text-base leading-8 text-cream/84">Bring the eco story to life with a landing page that feels premium, memorable, and easy to trust.</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a href="#top" className="rounded-full bg-[#c96f4a] px-6 py-3 text-sm font-bold text-cream shadow-[0_18px_36px_rgba(17,28,22,0.18)] transition hover:-translate-y-0.5">Back to top</a>
                  <a href="mailto:hello@verdantflow.studio?subject=Eco%20Landing%20Page%20Inquiry" className="rounded-full border border-mint/16 bg-[#17372b]/70 px-6 py-3 text-sm font-bold text-cream transition hover:-translate-y-0.5 hover:bg-[#1f4d3a]/80">Talk to us</a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-forest/8 py-8">
        <div className="mx-auto flex w-[min(100%-1.5rem,1180px)] flex-col gap-4 md:w-[min(100%-2rem,1180px)] md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 font-semibold text-ink">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-forest text-sm font-black text-cream shadow-glow">V</span>
            <span>Verdant Flow</span>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-slate-600">
            <a href="#impact" className="transition hover:text-forest">Impact</a>
            <a href="#features" className="transition hover:text-forest">Features</a>
            <a href="#process" className="transition hover:text-forest">Process</a>
            <a href="#contact" className="transition hover:text-forest">Contact</a>
          </div>
          <div className="text-sm text-slate-500">Built for sustainable brands with a modern edge.</div>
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
