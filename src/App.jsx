
import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { ArrowRight, Play, Pause, ChevronDown, Shield, Zap, Wind, Eye, Settings, Award } from 'lucide-react';

import back from "./assets/back.jpg";
import race from "./assets/race.jpg";
import steering from "./assets/steering.jpg";
import light from "./assets/light.jpg";
import front from "./assets/front.jpg";
import porsche from "./assets/porsche.jpg";
import animation from "./assets/animation.mp4";
import track1 from "./assets/track1.mp4";
import track3 from "./assets/track3.mp4";

// ─── Reusable Fade-In Wrapper ────────────────────────────────────────────────
const FadeIn = ({ children, delay = 0, y = 30, className = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ─── Label ────────────────────────────────────────────────────────────────────
const Label = ({ children, light: isLight = false }) => (
  <span className={`text-[10px] font-bold uppercase tracking-[0.25em] ${isLight ? 'text-zinc-400' : 'text-[#d5001c]'}`}>
    {children}
  </span>
);

// ─── Section Heading ──────────────────────────────────────────────────────────
const SectionHeading = ({ label, title, subtitle, light: isLight = false, center = false }) => (
  <div className={`mb-14 ${center ? 'text-center' : ''}`}>
    {label && <Label light={isLight}>{label}</Label>}
    <h2 className={`mt-3 text-4xl md:text-5xl xl:text-6xl font-light leading-tight tracking-tight ${isLight ? 'text-white' : 'text-zinc-900'}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`mt-4 max-w-2xl ${center ? 'mx-auto' : ''} text-sm md:text-base leading-relaxed ${isLight ? 'text-zinc-400' : 'text-zinc-500'}`}>
        {subtitle}
      </p>
    )}
  </div>
);

// ─── Stat ─────────────────────────────────────────────────────────────────────
const Stat = ({ value, unit, label }) => (
  <div className="text-center">
    <div className="flex items-end justify-center gap-1">
      <span className="text-4xl md:text-5xl font-light text-white tracking-tight">{value}</span>
      <span className="text-lg text-zinc-400 mb-1">{unit}</span>
    </div>
    <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-zinc-500">{label}</p>
  </div>
);

// ─── Feature Card ─────────────────────────────────────────────────────────────
const FeatureCard = ({ icon: Icon, title, desc, dark = false }) => (
  <div className={`group p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${dark ? 'bg-zinc-900 border-zinc-800 hover:border-zinc-700' : 'bg-white border-zinc-200 hover:border-zinc-300 hover:shadow-xl'}`}>
    <div className="w-12 h-12 rounded-xl bg-[#d5001c]/10 flex items-center justify-center mb-5">
      <Icon size={22} className="text-[#d5001c]" />
    </div>
    <h4 className={`font-semibold text-base mb-2 ${dark ? 'text-white' : 'text-zinc-900'}`}>{title}</h4>
    <p className={`text-sm leading-relaxed ${dark ? 'text-zinc-400' : 'text-zinc-500'}`}>{desc}</p>
  </div>
);

// ─── Spec Row ─────────────────────────────────────────────────────────────────
const SpecRow = ({ label, value, last = false }) => (
  <div className={`flex justify-between items-center py-4 ${!last ? 'border-b border-zinc-200' : ''}`}>
    <span className="text-sm text-zinc-500">{label}</span>
    <span className="text-sm font-semibold text-zinc-900">{value}</span>
  </div>
);

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.25], [1, 0.92]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const toggleVideo = () => {
    if (!videoRef.current) return;
    playing ? videoRef.current.pause() : videoRef.current.play();
    setPlaying(!playing);
  };

  return (
    <div className="bg-white text-zinc-900 font-sans antialiased overflow-x-hidden selection:bg-[#d5001c] selection:text-white">

      {/* ── NAVBAR ─────────────────────────────────────────────────────── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className={`text-lg font-black tracking-[0.35em] transition-colors duration-300 ${scrolled ? 'text-zinc-900' : 'text-white'}`}>
            PORSCHE
          </a>

          {/* Nav Links */}
          {/* Nav Links */}
<nav className="hidden lg:flex items-center gap-10">
  {['Models', 'Experience', 'Motorsport', 'Heritage', 'Configure'].map(item => (
    <a
      key={item}
      href="#"
      className={`text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 hover:text-[#d5001c] ${scrolled ? 'text-zinc-600' : 'text-white/80'}`}
    >
      {item}
    </a>
  ))}
</nav>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <button className={`hidden md:block text-[10px] font-bold uppercase tracking-[0.18em] px-5 py-2 border transition-all duration-300 ${scrolled ? 'border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white' : 'border-white text-white hover:bg-white hover:text-zinc-900'}`}>
              Find a Dealer
            </button>
            <button className="bg-[#d5001c] hover:bg-[#b00017] text-white text-[10px] font-bold uppercase tracking-[0.18em] px-5 py-2 transition-colors duration-200">
              Configure
            </button>
          </div>
        </div>
      </header>

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="relative h-screen bg-zinc-950 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img src={back} alt="Porsche 911 Turbo S" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/80" />
        </div>

        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="relative h-full flex flex-col justify-end pb-20 px-6 md:px-16 xl:px-24"
        >
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-[1px] bg-[#d5001c]" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/60 font-semibold">The Apex of Innovation</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-6xl md:text-8xl xl:text-[10rem] font-extralight text-white leading-none tracking-tight mb-6"
          >
            911<br />
            <span className="italic font-light text-5xl md:text-7xl xl:text-8xl text-white/80">Turbo S</span>
          </motion.h1>

          {/* Desc + CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="flex flex-col md:flex-row md:items-end gap-8 mt-2"
          >
            <p className="text-sm text-white/50 max-w-xs leading-relaxed">
              648 hp. Twin-turbo. All-wheel drive. The car that redefined what a sports car could be.
            </p>
            <div className="flex gap-3 flex-wrap">
              <button className="group flex items-center gap-2 bg-[#d5001c] hover:bg-[#b00017] text-white text-[11px] font-bold uppercase tracking-[0.2em] px-7 py-4 transition-all">
                Build Yours
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="flex items-center gap-2 border border-white/30 hover:border-white text-white text-[11px] font-bold uppercase tracking-[0.2em] px-7 py-4 transition-all">
                Discover More
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="absolute bottom-6 right-10 flex flex-col items-center gap-2"
        >
          <ChevronDown size={18} className="text-white/30 animate-bounce" />
        </motion.div>
      </section>

      {/* ── PERFORMANCE BAR ─────────────────────────────────────────────── */}
      <section className="bg-zinc-950 border-b border-zinc-800">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-14 grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-0 md:divide-x md:divide-zinc-800">
          <Stat value="2.7" unit="s" label="0–100 km/h" />
          <Stat value="330" unit="km/h" label="Top Speed" />
          <Stat value="650" unit="hp" label="Max Power" />
          <Stat value="800" unit="Nm" label="Peak Torque" />
        </div>
      </section>

      {/* ── DESIGN OVERVIEW (LIGHT) ──────────────────────────────────────── */}
      <section className="bg-white py-24 md:py-36">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <Label>Design Philosophy</Label>
              <h2 className="mt-4 text-4xl md:text-5xl font-light leading-tight text-zinc-900">
                Form follows<br />
                <span className="italic">function.</span>
              </h2>
              <p className="mt-6 text-zinc-500 leading-relaxed max-w-md">
                Every contour of the 911 Turbo S is shaped by aerodynamic necessity. The wide body, the adaptive rear wing, the precisely sculpted air intakes — all engineered to generate downforce, manage heat, and slice through air with minimal resistance.
              </p>
              <p className="mt-4 text-zinc-500 leading-relaxed max-w-md">
                The result is a car that looks aggressive because it is. There is no superfluous styling — only purposeful, beautiful engineering.
              </p>
              <a href="#" className="group mt-8 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#d5001c] hover:gap-4 transition-all">
                Explore Design <ArrowRight size={14} />
              </a>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
                <img src={steering} alt="Porsche 911 cockpit" className="w-full h-full object-cover" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── IMAGE MOSAIC (DARK) ──────────────────────────────────────────── */}
      <section className="bg-zinc-950 py-24 md:py-36">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <FadeIn>
            <SectionHeading
              label="Exterior & Aerodynamics"
              title={<>Sculpted<br /><span className="italic font-light">by air.</span></>}
              subtitle="Every surface is a statement. The 911 Turbo S wears its performance visibly — from the widened haunches to the signature matrix LED headlights."
              light
            />
          </FadeIn>

          {/* Mosaic grid */}
          <div className="grid grid-cols-12 grid-rows-[280px_280px] gap-4">
            <FadeIn className="col-span-12 md:col-span-7 row-span-2 relative rounded-2xl overflow-hidden group">
              <img src={light} alt="Porsche rear wing" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-5 left-5 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-[10px] uppercase tracking-widest text-white/70">Active Aerodynamics</p>
                <p className="text-white font-semibold">Adaptive Rear Spoiler</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="col-span-12 md:col-span-5 relative rounded-2xl overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800"
                alt="Porsche interior"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-[9px] uppercase tracking-wider text-white">
                Sport Chrono Interior
              </div>
            </FadeIn>

            <FadeIn delay={0.15} className="col-span-12 md:col-span-3 relative rounded-2xl overflow-hidden group">
              <img src={front} alt="Porsche front" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </FadeIn>

            <FadeIn delay={0.2} className="col-span-12 md:col-span-2 bg-[#d5001c] rounded-2xl flex flex-col justify-end p-6">
              <span className="text-5xl font-extralight text-white">911</span>
              <p className="text-[10px] uppercase tracking-widest text-white/70 mt-1">Turbo S</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── ENGINE & PERFORMANCE (LIGHT) ─────────────────────────────────── */}
      <section className="bg-white py-24 md:py-36">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn delay={0.1}>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
                <img src={porsche} alt="Porsche engine" className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-[#d5001c] text-white text-[9px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full">
                  Flat-Six
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <Label>Powertrain</Label>
              <h2 className="mt-4 text-4xl md:text-5xl font-light leading-tight text-zinc-900">
                The heart of<br />
                <span className="italic">a legend.</span>
              </h2>
              <p className="mt-6 text-zinc-500 leading-relaxed max-w-md">
                At the core is a 3.8-litre twin-turbocharged flat-six, tuned to deliver 650 hp and 800 Nm of torque. Paired with an 8-speed PDK dual-clutch transmission, it launches from 0 to 100 km/h in a mind-bending 2.7 seconds.
              </p>
              <p className="mt-4 text-zinc-500 leading-relaxed max-w-md">
                The engine's character is unmistakable — a deep, resonant note at idle that crescendos into a focused howl at full throttle. Pure mechanical theatre.
              </p>

              {/* Mini specs */}
              <div className="mt-8 grid grid-cols-3 gap-6">
                {[
                  { v: '3.8L', l: 'Displacement' },
                  { v: '8-spd', l: 'PDK Gearbox' },
                  { v: 'AWD', l: 'Porsche Traction' },
                ].map(s => (
                  <div key={s.l} className="border-l-2 border-[#d5001c] pl-4">
                    <p className="text-xl font-semibold text-zinc-900">{s.v}</p>
                    <p className="text-[10px] uppercase tracking-widest text-zinc-400 mt-0.5">{s.l}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── FEATURES GRID (LIGHT) ────────────────────────────────────────── */}
      <section className="bg-zinc-50 py-24 md:py-36">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <FadeIn>
            <SectionHeading
              label="Technology & Features"
              title={<>Engineered to<br /><span className="italic">perfection.</span></>}
              subtitle="Every system works in concert — from the adaptive chassis to the intelligent driver assistance suite. The 911 Turbo S thinks as fast as it moves."
            />
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Shield, title: 'Porsche Stability Management', desc: 'PSM continuously monitors driving dynamics and intervenes with targeted braking to maintain stability in critical situations.' },
              { icon: Zap, title: 'Porsche Active Suspension', desc: 'PASM electronically adjusts damper stiffness on each wheel in real time, delivering sports-car agility and comfort.' },
              { icon: Wind, title: 'Active Aerodynamics', desc: 'The adaptive front lip and rear spoiler adjust automatically to provide optimal downforce and drag balance at any speed.' },
              { icon: Eye, title: 'Night Vision Assist', desc: 'Infrared cameras detect pedestrians and animals beyond the reach of headlights, alerting the driver with visual warnings.' },
              { icon: Settings, title: 'Sport Chrono Package', desc: 'Includes a Mode Switch for Normal, Sport, Sport Plus and Individual drive modes, plus launch control for maximum acceleration.' },
              { icon: Award, title: 'Carbon Ceramic Brakes', desc: 'PCCB brakes offer shorter stopping distances, exceptional fade resistance, and dramatically reduced unsprung weight.' },
            ].map((f, i) => (
              <FadeIn key={f.title} delay={i * 0.07}>
                <FeatureCard {...f} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── FULL SPECS (LIGHT) ───────────────────────────────────────────── */}
      <section className="bg-white py-24 md:py-36">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <Label>Technical Specifications</Label>
              <h2 className="mt-4 text-4xl md:text-5xl font-light leading-tight text-zinc-900">
                Numbers that<br /><span className="italic">define excellence.</span>
              </h2>
              <p className="mt-6 text-zinc-500 leading-relaxed max-w-sm">
                The 911 Turbo S is defined not by a single headline figure, but by the extraordinary depth of its engineering across every measurable dimension.
              </p>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="divide-y divide-zinc-200">
                <SpecRow label="Engine" value="3.8L Twin-Turbo Flat-Six" />
                <SpecRow label="Output" value="650 hp (478 kW)" />
                <SpecRow label="Torque" value="800 Nm (590 lb-ft)" />
                <SpecRow label="Transmission" value="8-speed PDK" />
                <SpecRow label="Drive" value="All-wheel drive (PTM)" />
                <SpecRow label="0–100 km/h" value="2.7 seconds" />
                <SpecRow label="0–200 km/h" value="8.9 seconds" />
                <SpecRow label="Top Speed" value="330 km/h (205 mph)" />
                <SpecRow label="Fuel Consumption" value="11.1 L/100 km (WLTP)" />
                <SpecRow label="Kerb Weight" value="1,640 kg" last />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── VIDEO SECTION (DARK) ─────────────────────────────────────────── */}
      <section className="bg-zinc-950 py-24 md:py-36">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <FadeIn className="text-center mb-16">
            <Label light>Cinematic Experience</Label>
            <h2 className="mt-4 text-4xl md:text-6xl font-light text-white">
              Feel the<br />
              <span className="italic">thunder.</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="relative rounded-2xl overflow-hidden group shadow-2xl">
              <video
                ref={videoRef}
                className="w-full aspect-video object-cover"
                poster={back}
                loop
                muted={!playing}
              >
                <source src={animation} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />

              {/* Play button */}
              <button
                onClick={toggleVideo}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-18 h-18 rounded-full border-2 border-white/60 hover:border-white bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center transition-all"
                style={{ width: 72, height: 72 }}
              >
                {playing
                  ? <Pause size={28} className="text-white" />
                  : <Play size={28} className="text-white ml-1" fill="white" />
                }
              </button>

              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="text-[10px] uppercase tracking-[0.25em] text-white/50">The Sound of Performance</p>
                <p className="text-lg font-light text-white mt-1">Experience the flat-six symphony — pure, emotional, unforgettable.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── MOTORSPORT / RACE (DARK) ─────────────────────────────────────── */}
      <section className="bg-black py-24 md:py-36">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <Label light>Motorsport DNA</Label>
                <h2 className="mt-4 text-4xl md:text-5xl font-light text-white leading-tight">
                  Born on the<br />
                  <span className="italic">Nürburgring.</span>
                </h2>
              </div>
              <p className="text-zinc-500 max-w-sm text-sm leading-relaxed">
                Every 911 carries decades of motorsport heritage. The Turbo S has been honed on the world's most demanding circuits — not despite road use, but because of it.
              </p>
            </div>
          </FadeIn>

          {/* Race image — full width hero */}
          <FadeIn>
            <div className="relative rounded-2xl overflow-hidden h-[60vh] md:h-[75vh] mb-6 group">
              <img src={race} alt="Porsche on track" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 max-w-sm">
                <p className="text-[10px] uppercase tracking-[0.25em] text-white/60 mb-3">Nürburgring Nordschleife</p>
                <h3 className="text-3xl md:text-4xl font-light text-white leading-tight">
                  7 minutes,<br />
                  <span className="italic">16 seconds.</span>
                </h3>
                <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
                  The 911 Turbo S holds one of the fastest ever lap times for a road-legal production car on the Green Hell.
                </p>
              </div>
              <div className="absolute top-6 right-6 bg-[#d5001c] text-white text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2">
                Track Record
              </div>
            </div>
          </FadeIn>

          {/* Two-video grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <FadeIn delay={0.1}>
              <div className="relative rounded-2xl overflow-hidden aspect-video group">
                <video className="w-full h-full object-cover" autoPlay muted loop playsInline>
                  <source src={track1} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white font-semibold text-sm">Acceleration Run</p>
                  <p className="text-[10px] uppercase tracking-widest text-white/60">Launch Control</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="relative rounded-2xl overflow-hidden aspect-video group">
                <video className="w-full h-full object-cover" autoPlay muted loop playsInline>
                  <source src={track3} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white font-semibold text-sm">Circuit Performance</p>
                  <p className="text-[10px] uppercase tracking-widest text-white/60">Aerokit Package</p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Race stats row */}
          <FadeIn delay={0.1}>
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { n: '70+', l: 'Years of Racing Heritage' },
                { n: '30k', l: 'Race Victories Worldwide' },
                { n: '#1', l: '24h Le Mans Overall Wins' },
                { n: '100%', l: 'Racing DNA in Every 911' },
              ].map(({ n, l }) => (
                <div key={l} className="border border-zinc-800 rounded-xl p-6">
                  <p className="text-3xl font-light text-white">{n}</p>
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500 mt-2 leading-relaxed">{l}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── INTERIOR (LIGHT) ─────────────────────────────────────────────── */}
      <section className="bg-white py-24 md:py-36">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <FadeIn>
            <SectionHeading
              label="Interior"
              title={<>The driver's<br /><span className="italic">sanctum.</span></>}
              subtitle="Every control is within reach. Every detail is purposeful. The cockpit of the 911 Turbo S is designed around a single individual: the driver."
            />
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-5">
            <FadeIn className="md:col-span-2 relative rounded-2xl overflow-hidden aspect-[16/9]">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1400"
                alt="Porsche interior"
                className="w-full h-full object-cover"
              />
            </FadeIn>

            <FadeIn delay={0.1} className="flex flex-col gap-5">
              <div className="bg-zinc-50 rounded-2xl p-7 flex-1">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-3">Porsche Communication Management</p>
                <p className="text-zinc-700 text-sm leading-relaxed">A 10.9-inch HDR touchscreen with intuitive controls and integrated navigation, audio, and connectivity.</p>
              </div>
              <div className="bg-zinc-900 rounded-2xl p-7 flex-1">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-3">Sport Seats Plus</p>
                <p className="text-zinc-300 text-sm leading-relaxed">18-way adjustable seats with memory function, providing optimal lateral support and unmatched comfort.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER (DARK) ────────────────────────────────────────────── */}
      <section className="relative bg-zinc-950 py-36 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={back} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-screen-xl mx-auto px-6 md:px-12 text-center">
          <FadeIn>
            <Label light>Configure Your 911 Turbo S</Label>
            <h2 className="mt-6 text-5xl md:text-7xl font-extralight text-white leading-none">
              Make it<br /><span className="italic">yours.</span>
            </h2>
            <p className="mt-6 text-zinc-400 max-w-lg mx-auto text-sm leading-relaxed">
              Choose from an extraordinary range of colours, trims, packages and personalisation options through Porsche Exclusive Manufaktur. No two need ever be alike.
            </p>
            <div className="mt-10 flex gap-4 justify-center flex-wrap">
              <button className="group flex items-center gap-2 bg-[#d5001c] hover:bg-[#b00017] text-white text-[11px] font-bold uppercase tracking-[0.2em] px-8 py-4 transition-all">
                Start Configuring <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border border-white/30 hover:border-white text-white text-[11px] font-bold uppercase tracking-[0.2em] px-8 py-4 transition-all">
                Book a Test Drive
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────── */}
      <footer className="bg-zinc-950 border-t border-zinc-900">
        {/* Upper footer */}
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            {
              heading: 'Models',
              links: ['911 Carrera', '911 Turbo S', 'Cayenne', 'Taycan', 'Panamera', 'Macan'],
            },
            {
              heading: 'Experience',
              links: ['Porsche Drive', 'Porsche Track Experience', 'Porsche Events', 'Porsche News'],
            },
            {
              heading: 'About',
              links: ['Our Heritage', 'Sustainability', 'Careers', 'Press', 'Investors'],
            },
            {
              heading: 'Support',
              links: ['Find a Dealer', 'Service & Maintenance', 'Genuine Parts', 'Porsche Connect'],
            },
          ].map(col => (
            <div key={col.heading}>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-5">{col.heading}</p>
              <ul className="space-y-3">
                {col.links.map(l => (
                  <li key={l}>
                    <a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Lower footer bar */}
        <div className="border-t border-zinc-900">
          <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-7 flex flex-col md:flex-row items-center justify-between gap-5">
            <span className="text-lg font-black tracking-[0.35em] text-white">PORSCHE</span>
            <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center">
              {['Legal Notice', 'Privacy Policy', 'Cookie Settings', 'Accessibility'].map(link => (
                <a key={link} href="#" className="text-[10px] uppercase tracking-[0.15em] text-zinc-600 hover:text-zinc-400 transition-colors">{link}</a>
              ))}
            </div>
            <p className="text-[10px] text-zinc-700">© 2025 Dr. Ing. h.c. F. Porsche AG</p>
          </div>
        </div>
      </footer>

    </div>
  );
}


// when i pasete this code in my app.jsx this show full error why?