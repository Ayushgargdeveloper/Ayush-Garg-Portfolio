/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion, useReducedMotion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { 
  Github, 
  Instagram,
  Linkedin, 
  Mail, 
  Phone,
  Code2, 
  Server, 
  Database, 
  Terminal, 
  Trophy,
  Briefcase,
  ArrowRight,
  ArrowUp,
  Globe
} from "lucide-react";
import { PORTFOLIO_DATA, Project, Experience } from "./data";
import profilePhoto from "./assets/images/ayush_profile.jpg";

const SKILL_CATEGORIES = ['Language', 'Frontend', 'Backend', 'Database', 'Tool', 'Concept'] as const;
const MARQUEE_SKILLS = [...PORTFOLIO_DATA.skills, ...PORTFOLIO_DATA.skills, ...PORTFOLIO_DATA.skills];
const WORKFLOW_STEPS = [
  { id: '01', title: 'IDEATION', desc: 'Analyzing system requirements and architectural constraints.' },
  { id: '02', title: 'LOGIC_BUILD', desc: 'Constructing robust backend workflows and data models.' },
  { id: '03', title: 'INTERFACE', desc: 'Crafting responsive and high-performance user experiences.' },
  { id: '04', title: 'DEPLOY', desc: 'Optimizing for production and continuous integration.' }
];
const HERO_METRICS = [
  ["03+", "Production Projects"],
  ["2026", "Software Developer"],
  ["Jaipur", "Available Remote"]
];
const PROJECT_SHOWCASE_CONFIG: Record<string, {
  eyebrow: string;
  title: string;
  cta: string;
  panels: string[];
  stages: string[];
  accent: string;
}> = {
  "doctors-hub": {
    eyebrow: "Doctor Availability",
    title: "Book trusted care in real time",
    cta: "Find Slot",
    panels: ["Cardiology", "10:30 AM", "Available"],
    stages: ["Availability", "Slot Lock", "Confirmation"],
    accent: "Care OS"
  },
  "wellmind-junction": {
    eyebrow: "Wellness Assessment",
    title: "Track mental health with clarity",
    cta: "Start Check",
    panels: ["Mood Score", "Profile", "Progress"],
    stages: ["Profile", "Assessment", "AI ChatBot"],
    accent: "Wellness OS"
  },
  "chai-wale": {
    eyebrow: "Cafe Ordering",
    title: "Order chai, reserve tables, pay fast",
    cta: "Open Menu",
    panels: ["Menu", "Booking", "Payment"],
    stages: ["Browse Menu", "Book Table", "Payment"],
    accent: "Cafe OS"
  }
};

const SectionHeader = React.memo(({ title, label }: { title: string; label: string }) => (
  <div className="mb-16">
    <span className="section-label">{label}</span>
    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-text-main mt-4">{title}</h2>
  </div>
));

const LocalTime = React.memo(() => {
  const [time, setTime] = React.useState(() => new Date());

  React.useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="font-mono text-lg font-bold text-text-main tabular-nums">
      {time.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
    </span>
  );
});

const ProjectFrontPage = React.memo(({ project }: { project: Project }) => {
  const config = PROJECT_SHOWCASE_CONFIG[project.id] ?? {
    eyebrow: project.category,
    title: project.title,
    cta: "Explore",
    panels: project.tech,
    stages: project.tech,
    accent: "Project OS"
  };
  const shouldFitScreenshot = project.id === "wellmind-junction";

  if (project.image) {
    return (
      <div className="relative h-full bg-bg overflow-hidden">
        {shouldFitScreenshot && <div className="absolute inset-0 grid-bg opacity-10" />}
        <img
          src={project.image}
          alt={project.title}
          className={`relative z-10 w-full h-full transition-all duration-700 ${
            shouldFitScreenshot
              ? "object-contain p-4 md:p-5 grayscale group-hover:grayscale-0 scale-[0.97] group-hover:scale-100 drop-shadow-2xl"
              : "object-cover object-top grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100"
          }`}
          referrerPolicy="no-referrer"
        />
        <div className={`absolute inset-0 z-20 pointer-events-none ${
          shouldFitScreenshot ? "bg-gradient-to-t from-bg/90 via-transparent to-bg/10" : "bg-gradient-to-t from-bg via-transparent to-transparent"
        }`} />
        <div className="absolute left-5 right-5 bottom-5 flex items-center justify-between gap-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-accent">{config.accent}</span>
          <span className="bg-accent text-black px-3 py-2 font-mono text-[9px] font-black uppercase tracking-widest">
            {config.cta}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-bg text-text-main p-6 md:p-8 flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-10" />
      <div className="relative z-10 flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.3em] text-text-dim mb-10">
        <span>{config.eyebrow}</span>
        <span className="text-accent">{config.accent}</span>
      </div>
      <div className="relative z-10 mt-auto mb-auto">
        <span className="inline-flex mb-5 px-3 py-2 border border-accent/30 text-accent font-mono text-[9px] uppercase tracking-[0.25em]">
          {project.status}
        </span>
        <h4 className="text-4xl md:text-6xl font-black uppercase leading-[0.9] tracking-tighter max-w-md">
          {config.title}
        </h4>
        <button className="mt-8 bg-accent text-black px-5 py-4 font-mono text-[10px] font-black uppercase tracking-widest">
          {config.cta}
        </button>
      </div>
      <div className="relative z-10 grid grid-cols-3 gap-3 mt-10">
        {config.panels.map(panel => (
          <div key={panel} className="min-h-20 border border-border bg-card/80 p-3 flex items-end">
            <span className="font-mono text-[9px] uppercase tracking-widest text-text-muted">{panel}</span>
          </div>
        ))}
      </div>
    </div>
  );
});

export default function App() {
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  React.useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#050807');
    localStorage.setItem('theme', 'dark');
  }, []);

  const [toast, setToast] = React.useState<string | null>(null);
  
  React.useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (msg: string) => setToast(msg);

  const { 
    name, 
    objective, 
    education, 
    skills, 
    experience, 
    projects, 
    achievements,
    github,
    instagram,
    linkedin,
    email,
    location,
    phone
  } = PORTFOLIO_DATA;

  return (
    <div className="min-h-screen relative selection:bg-accent selection:text-black transition-colors duration-500">
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="fixed bottom-12 right-12 z-[200] bg-accent text-black px-6 py-4 font-mono text-xs font-black uppercase tracking-widest shadow-2xl flex items-center gap-4"
          >
            <Terminal size={14} />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-[100] origin-left shadow-[0_0_15px_var(--accent)]" 
        style={{ scaleX }}
      />

      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 z-[120] h-12 w-12 md:h-14 md:w-14 rounded-full border border-accent/40 bg-bg/90 text-accent shadow-[0_0_28px_rgba(0,245,160,0.18)] backdrop-blur-md flex items-center justify-center transition-all hover:-translate-y-1 hover:bg-accent hover:text-black hover:shadow-[0_0_32px_rgba(0,245,160,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
      >
        <ArrowUp size={22} strokeWidth={2.6} />
      </button>

      {/* Modern Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
        <div className="max-w-7xl mx-auto min-h-[64px] md:h-[68px] px-3 sm:px-4 md:px-5 flex items-center justify-between gap-3 nav-blur rounded-2xl">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group cursor-pointer min-w-0"
            aria-label="Go to home"
          >
            <div className="w-10 h-10 rounded-xl border border-accent/25 bg-accent/10 text-accent flex items-center justify-center font-mono text-xs font-black shadow-[0_0_20px_rgba(0,245,160,0.08)] shrink-0">
              AG
            </div>
            <span className="font-display text-base sm:text-lg md:text-xl font-black tracking-tighter uppercase whitespace-nowrap leading-none truncate">
              Ayush <span className="text-accent">Garg</span>
            </span>
          </a>

          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <div className="hidden md:flex items-center gap-1.5 rounded-full border border-border bg-bg/45 p-1 font-mono text-[10px] uppercase tracking-widest">
              <a href="#works" className="nav-link">Projects</a>
              <a href="#exp" className="nav-link">Exp</a>
              <a href="#achievements" className="nav-link">Achievement</a>
              <a href="#tools" className="nav-link">Tools</a>
            </div>

            <a href={`https://${linkedin}`} target="_blank" rel="noreferrer" className="h-10 px-3 sm:px-4 rounded-full bg-accent text-black flex items-center gap-2 font-mono text-[10px] font-black uppercase tracking-widest hover:shadow-[0_0_24px_rgba(0,245,160,0.35)] transition-all whitespace-nowrap">
              <span>Connect</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Grid Overlay */}
      <div className="fixed inset-0 grid-bg opacity-20 pointer-events-none -z-20" />
      
      {/* Animated Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <motion.div 
          animate={shouldReduceMotion ? undefined : {
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={shouldReduceMotion ? undefined : { duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-accent/10 blur-[150px] rounded-full" 
        />
        <motion.div 
          animate={shouldReduceMotion ? undefined : {
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={shouldReduceMotion ? undefined : { duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-accent/5 blur-[150px] rounded-full" 
        />
      </div>

      <main className="max-w-7xl mx-auto px-6 pt-28 pb-12 md:pt-36 md:pb-48 relative overflow-x-hidden">
        
        {/* Editorial Hero Section */}
        <section className="relative min-h-[72vh] md:min-h-[82vh] flex flex-col justify-center mb-24 md:mb-48">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
              <div className="lg:col-span-7 w-full">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-5 md:mb-8 inline-flex max-w-full items-center gap-3 rounded-full border border-accent/20 bg-bg/80 px-4 py-2 backdrop-blur-sm"
                >
                  <Globe size={14} className="text-accent animate-spin-slow shrink-0" />
                  <span className="min-w-0 text-accent font-mono text-[10px] tracking-[0.28em] uppercase whitespace-nowrap overflow-hidden text-ellipsis">{location}</span>
                </motion.div>

                <h1 className="text-text-main flex flex-col mb-8 md:mb-10 select-none leading-[0.85]">
                  <motion.span 
                    initial={{ scale: 2, y: -100, opacity: 0, skewX: -10 }}
                    animate={{ scale: 1, y: 0, opacity: 0.4, skewX: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                    className="text-7xl md:text-9xl lg:text-[10rem] font-black tracking-tighter uppercase"
                  >
                    Ayush
                  </motion.span>
                  <motion.span 
                    initial={{ scale: 2, y: 100, opacity: 0, skewX: 10 }}
                    animate={{ scale: 1, y: 0, opacity: 1, skewX: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                    className="text-accent flex items-baseline gap-4 text-7xl md:text-9xl lg:text-[10rem] font-black tracking-tighter uppercase"
                  >
                    Garg
                    <span className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-accent animate-ping hidden md:block" />
                  </motion.span>
                </h1>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-xl md:text-3xl text-text-muted font-normal md:font-light leading-snug max-w-3xl mb-8"
                >
                  Architecting <span className="text-text-main font-semibold border-b-2 border-accent">robust systems</span> and high-performance digital experiences.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border border border-border mb-8 md:mb-10 max-w-3xl"
                >
                  {HERO_METRICS.map(([value, label]) => (
                    <div key={label} className="bg-card/70 p-4">
                      <span className="block text-2xl font-black text-accent font-mono">{value}</span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-text-dim">{label}</span>
                    </div>
                  ))}
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-8 text-text-dim font-mono text-[10px] sm:text-xs uppercase tracking-widest"
                >
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(email);
                      showToast('Email_Copied_To_Clipboard');
                    }}
                    className="group flex items-center gap-3 hover:text-accent transition-all cursor-pointer"
                  >
                    <Mail size={16} /> <span className="group-hover:translate-x-1 transition-transform truncate">{email}</span>
                  </button>
                  <a href={`https://${linkedin}`} target="_blank" rel="noreferrer" className="group flex items-center gap-3 hover:text-accent transition-all">
                    <Linkedin size={16} /> <span className="group-hover:translate-x-1 transition-transform">LinkedIn</span>
                  </a>
                  <a href={`https://${github}`} target="_blank" rel="noreferrer" className="group flex items-center gap-3 hover:text-accent transition-all">
                    <Github size={16} /> <span className="group-hover:translate-x-1 transition-transform">GitHub</span>
                  </a>
                </motion.div>
              </div>

              <motion.div 
                initial={{ opacity: 0, rotate: 10 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="lg:col-span-5 relative group perspective-[1000px] w-full max-w-xl mx-auto lg:ml-auto"
              >
                <div className="relative border border-border bg-card/80 p-3 md:p-4 shadow-2xl transition-transform duration-700 group-hover:rotate-y-6">
                  <div className="mb-3 h-7 border border-border bg-bg flex items-center gap-2 px-3 overflow-hidden">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-text-dim whitespace-nowrap">Portfolio Command</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(210px,0.82fr)] gap-px bg-border border border-border overflow-hidden">
                    <div className="bg-bg min-h-72 md:min-h-80 overflow-hidden relative">
                      <img
                        src={profilePhoto}
                        alt={`${name} profile photo`}
                        className="h-full min-h-72 md:min-h-80 w-full object-cover object-[50%_18%]"
                      />
                    </div>
                    <div className="bg-bg p-4 md:p-5 flex flex-col justify-between gap-5 min-w-0 overflow-hidden">
                      <div className="min-w-0">
                        <span className="section-label !text-accent mb-4">Profile</span>
                        <h2 className="text-[1.35rem] md:text-[1.55rem] font-black text-text-main uppercase leading-none tracking-normal">
                          <span className="block whitespace-nowrap">Software</span>
                          <span className="block whitespace-nowrap">Developer</span>
                        </h2>
                      </div>
                      <div className="space-y-3">
                        {["Backend APIs", "Product UI", "Data Systems"].map((item) => (
                          <div key={item} className="flex items-center gap-3 min-w-0">
                            <span className="w-2 h-2 bg-accent rounded-full shrink-0" />
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted truncate">{item}</span>
                          </div>
                        ))}
                      </div>
                      <div className="border border-accent/20 bg-accent/5 p-4">
                        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-accent block mb-2">Current</span>
                        <p className="text-text-main font-bold text-sm md:text-base leading-snug">Building reliable web systems</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-accent -translate-x-1.5 -translate-y-1.5" />
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-accent translate-x-1.5 translate-y-1.5" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Marquee Tech Stack */}
        <div className="py-12 md:py-24 border-y border-border overflow-hidden bg-card/20 -mx-6 md:-mx-24 px-6 md:px-24">
          <motion.div 
            animate={shouldReduceMotion ? undefined : { x: [0, -1500] }}
            transition={shouldReduceMotion ? undefined : { duration: 40, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 md:gap-24 whitespace-nowrap"
          >
            {MARQUEE_SKILLS.map((skill, i) => (
              <motion.span 
                key={i} 
                whileHover={{ scale: 1.1, color: "var(--accent)" }}
                className="text-5xl md:text-8xl font-black text-text-dim/20 hover:text-accent transition-colors cursor-default uppercase tracking-tighter"
              >
                {skill.name}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* The Mission & Foundations */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border my-24 md:my-48 overflow-hidden rounded-[2rem] border border-border">
          <div className="bg-bg p-8 md:p-24 flex flex-col justify-center">
            <span className="section-label">Core Philosophy</span>
            <h2 className="text-3xl md:text-6xl font-black text-text-main mb-8 md:mb-12 leading-[0.9] uppercase">
              Building the <br className="hidden sm:block"/>Invisible <br className="hidden sm:block"/>Infrastructure.
            </h2>
            <div className="relative">
              <p className="text-lg md:text-2xl text-text-muted leading-relaxed font-normal md:font-light italic z-10 relative">
                "{objective}"
              </p>
              <div className="absolute -top-8 -left-4 md:-top-12 md:-left-8 text-7xl md:text-9xl text-accent/5 font-serif select-none pointer-events-none italic">"</div>
            </div>
          </div>
          
          <div className="bg-contrast text-contrast-text p-8 md:p-24 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-border transition-colors duration-500">
            <span className="section-label !text-accent">Education / 2021-2025</span>
            <div className="space-y-8 md:space-y-12">
              <div>
                <h3 className="text-2xl md:text-4xl font-bold text-contrast-text mb-4 tracking-tight">{education.degree}</h3>
                <p className="opacity-70 text-lg md:text-xl font-medium">{education.institution}</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 md:pt-12 border-t border-contrast-text/10">
                <div className="space-y-1">
                  <span className="text-accent font-mono text-[10px] tracking-widest uppercase block">Academic Score</span>
                  <span className="text-xl md:text-2xl font-bold text-contrast-text font-mono">8.49 CGPA</span>
                </div>
                <div className="space-y-1">
                  <span className="text-accent font-mono text-[10px] tracking-widest uppercase block">Status</span>
                  <span className="text-xl md:text-2xl font-bold text-contrast-text font-mono tracking-tighter">EXCELLENCE_HONS</span>
                </div>
              </div>
              <div className="mt-8 md:mt-12 p-6 bg-accent/5 border border-accent/20 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl -mr-16 -mt-16 rounded-full" />
                <span className="text-accent font-mono text-[9px] uppercase tracking-[0.3em] block mb-3 opacity-60">Academic Metrics</span>
                <p className="text-sm md:text-base font-mono text-contrast-text font-bold leading-relaxed relative z-10 flex flex-wrap items-center gap-3">
                  {education.metrics.split(' | ').map((metric, i, arr) => (
                    <React.Fragment key={i}>
                      <span className="px-3 py-1 bg-contrast-text/5 rounded-md border border-contrast-text/10 group-hover:border-accent/30 transition-colors">
                        {metric}
                      </span>
                      {i < arr.length - 1 && <span className="text-accent opacity-30">|</span>}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Arsenal - Interactive Grid */}
        <section id="tools" className="py-24 md:py-48">
          <SectionHeader label="Specializations" title="Technical Arsenal" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-border bg-border gap-px">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat} className="bg-bg p-8 md:p-12 space-y-8 group hover:bg-accent/[0.02] transition-colors relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-px bg-accent/20 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-4 text-accent">
                    <div className="p-2.5 border border-accent/20 rounded-lg group-hover:border-accent group-hover:bg-accent/5 transition-all">
                      {cat === 'Language' && <Code2 size={20} />}
                      {cat === 'Frontend' && <Globe size={20} />}
                      {cat === 'Backend' && <Server size={20} />}
                      {cat === 'Database' && <Database size={20} />}
                      {cat === 'Tool' && <Terminal size={20} />}
                      {cat === 'Concept' && <Trophy size={20} />}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-mono text-[9px] font-black uppercase tracking-[0.3em] opacity-40">Category_0{cat.length}</span>
                      <span className="font-mono text-xs font-black uppercase tracking-[0.3em]">{cat}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 relative z-10 pt-4">
                  {skills.filter(s => s.category === cat).map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -2 }}
                      className="px-4 py-2 border border-border/50 text-[10px] font-mono text-text-muted hover:text-accent hover:border-accent/40 bg-card/10 flex items-center justify-between gap-4 transition-all"
                    >
                      <span>{skill.name}</span>
                      <span className="text-[8px] opacity-30">[{skill.level}%]</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience - Timeline */}
        <section id="exp" className="py-24 md:py-48">
          <SectionHeader label="Professional Journey" title="Experience" />
          <div className="space-y-24 md:space-y-32">
            {experience.map((exp: Experience, idx) => (
              <motion.div
                key={exp.company + exp.period}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="relative group grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12"
              >
                {/* Big Number Label */}
                <div className="absolute -left-12 -top-12 md:-left-24 md:-top-24 text-[10rem] md:text-[20rem] font-black text-accent/5 pointer-events-none select-none z-0 group-hover:text-accent/10 transition-colors">
                  0{idx + 1}
                </div>

                <div className="lg:col-span-4 space-y-4 md:space-y-6 relative z-10">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase">{exp.period}</span>
                    <div className="h-px flex-1 bg-border" />
                  </div>
                  <h4 className="text-3xl md:text-5xl font-black text-text-main group-hover:text-accent transition-colors duration-500 uppercase leading-tight md:leading-none">
                    {exp.company}
                  </h4>
                  <div className="flex items-center gap-3 text-text-dim font-mono text-[10px] uppercase tracking-widest whitespace-nowrap">
                    <MapPin size={12} className="text-accent" />
                    {exp.location || "On-Site"}
                  </div>
                </div>
                
                <div className="lg:col-span-8 lg:pl-12 lg:border-l border-border mt-4 lg:mt-0 relative z-10 bg-bg md:bg-transparent">
                  <div className="flex items-center gap-4 mb-6 md:mb-10">
                    <Briefcase size={18} className="text-accent" />
                    <span className="font-mono text-lg md:text-xl font-bold text-text-main tracking-tight uppercase">{exp.role}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {exp.description.map((item, i) => (
                      <div key={i} className="space-y-3 p-6 border border-border/50 bg-card/10 group-hover:border-accent/30 transition-colors">
                        <span className="text-accent font-mono text-[9px] opacity-60 select-none">// STEP_{i + 1}</span>
                        <p className="text-text-muted text-lg font-medium md:font-light leading-relaxed group-hover:text-text-main transition-colors">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects - Build Lab */}
        <section id="works" className="py-24 md:py-48">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 md:mb-20">
            <div className="lg:col-span-7">
              <SectionHeader label="Selected Outputs" title="Projects" />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-end gap-6">
              <p className="text-text-muted text-base md:text-lg leading-relaxed font-mono uppercase tracking-wider">
                A compact build lab for products, backend flows, and deployed interfaces.
              </p>
              <div className="grid grid-cols-3 gap-px bg-border border border-border">
                {[
                  ["03", "Projects"],
                  ["09", "Modules"],
                  ["24/7", "Live-ready"]
                ].map(([value, label]) => (
                  <div key={label} className="bg-bg p-4">
                    <span className="block text-2xl md:text-3xl font-black text-accent font-mono">{value}</span>
                    <span className="text-[9px] uppercase tracking-[0.3em] text-text-dim font-mono">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-border border border-border overflow-hidden">
            {projects.map((project: Project, idx) => {
              const hasLiveLink = Boolean(project.link && project.link !== "#");
              const number = String(idx + 1).padStart(2, "0");
              const showcase = PROJECT_SHOWCASE_CONFIG[project.id];
              const stages = showcase?.stages ?? project.tech;
              const isReversed = idx % 2 === 1;

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: idx * 0.08 }}
                  className="group relative overflow-hidden bg-bg lg:col-span-12"
                >
                  <div className="absolute inset-0 grid-bg opacity-[0.035] pointer-events-none" />
                  <div className="absolute left-0 top-0 h-full w-1 bg-accent scale-y-0 group-hover:scale-y-100 transition-transform duration-700 origin-top" />

                  <div className="relative z-10 grid lg:grid-cols-2 lg:min-h-[540px]">
                    <div className={`p-6 sm:p-8 md:p-12 flex flex-col ${isReversed ? "lg:order-2" : ""}`}>
                      <div className="flex items-start justify-between gap-6 mb-8">
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="w-14 h-14 border border-border bg-card flex items-center justify-center text-accent font-mono font-black shrink-0">
                            {number}
                          </div>
                          <div className="min-w-0">
                            <span className="font-mono text-[9px] uppercase tracking-[0.32em] text-accent block mb-2 truncate">
                              {project.category}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-widest text-text-dim">
                              {project.status}
                            </span>
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-xs font-black text-accent">{project.year}</span>
                      </div>

                      <h3 className="font-black uppercase leading-[0.92] tracking-tighter mb-6 text-4xl sm:text-5xl md:text-7xl text-text-main">
                        {project.title}
                      </h3>

                      <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-2xl mb-8">
                        {project.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border border border-border mb-9">
                        <div className="bg-card/60 p-5">
                          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-accent block mb-2">Impact</span>
                          <p className="text-text-main text-sm md:text-base font-bold">{project.impact}</p>
                        </div>
                        <div className="bg-card/60 p-5">
                          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-accent block mb-2">Scope</span>
                          <p className="text-text-main text-sm md:text-base font-bold">{project.scope}</p>
                        </div>
                      </div>

                      <div className="mt-auto flex flex-col gap-6">
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map(t => (
                            <span key={t} className="text-[9px] font-mono px-3 py-2 border border-border bg-card/40 text-text-muted uppercase tracking-widest group-hover:border-accent/40 group-hover:text-accent transition-colors">
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-border">
                          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-text-dim">
                            <span className="w-2 h-2 bg-accent rounded-full" />
                            Build signal stable
                          </div>
                          {hasLiveLink ? (
                            <motion.a
                              whileHover={{ x: 4 }}
                              href={project.link}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center justify-center gap-3 bg-accent text-black px-5 py-4 font-mono text-[10px] font-black uppercase tracking-widest"
                            >
                              View Live <ArrowRight size={14} />
                            </motion.a>
                          ) : (
                            <div className="inline-flex items-center justify-center gap-3 border border-accent/40 text-accent px-5 py-4 font-mono text-[10px] font-black uppercase tracking-widest">
                              Case Study <ArrowRight size={14} />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className={`border-t lg:border-t-0 ${isReversed ? "lg:border-r" : "lg:border-l"} border-border bg-card/30 p-4 sm:p-6 md:p-8 flex flex-col gap-6 ${isReversed ? "lg:order-1" : ""}`}>
                      <div className="relative min-h-[260px] sm:min-h-[360px] lg:min-h-0 lg:flex-1 overflow-hidden border border-border bg-bg shadow-2xl">
                        <ProjectFrontPage project={project} />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                        {stages.map((stage, stageIdx) => (
                          <div key={stage} className="flex items-center gap-4 min-w-0">
                            <span className="w-8 h-8 shrink-0 border border-accent/30 text-accent font-mono text-[10px] flex items-center justify-center">
                              {stageIdx + 1}
                            </span>
                            <div className="h-px flex-1 bg-border hidden sm:block" />
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted lg:text-right truncate">
                              {stage}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Achievements */}
        <section id="achievements" className="py-24 md:py-48 relative overflow-hidden border-t border-border">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
            <div className="lg:col-span-7">
              <SectionHeader label="Recognition" title="Milestones" />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-end">
              <p className="text-text-muted text-base md:text-lg leading-relaxed font-mono uppercase tracking-wider">
                Competitive results and continuous learning signals that back the engineering profile.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border mb-px">
            {[
              ["Top 15", "SIH 2024"],
              ["8th", "SIH SKIT Prelims"],
              ["Top Performer", "Google Cloud APL"],
              ["NPTEL", "Honors Learning"]
            ].map(([metric, label]) => (
              <div key={label} className="bg-bg p-6 md:p-8">
                <span className="block text-3xl md:text-5xl font-black text-accent font-mono mb-2">{metric}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-dim">{label}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border border-x border-b border-border">
            {achievements.map((ach, idx) => {
              const details = [
                {
                  label: "Leadership / Hackathon",
                  metric: "YuvaShakti",
                  note: "Team coordination, problem framing, and prototype execution under competition pressure.",
                  highlights: ["SIH 2024", "Top 15", "Team Lead"]
                },
                {
                  label: "Agentic AI / Google Cloud",
                  metric: "Top Performer - Jaipur",
                  note: "Recognized among Jaipur participants in the Agentic Premier League hosted by Google Cloud.",
                  highlights: ["Google Cloud", "Agentic AI", "Jaipur"]
                },
                {
                  label: "Academic Growth",
                  metric: "CS Honors",
                  note: "Structured coursework that strengthened fundamentals beyond the core degree track.",
                  highlights: ["NPTEL", "Honors", "CS Fundamentals"]
                }
              ][idx];

              return (
                <motion.article
                  key={ach}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: idx * 0.08 }}
                  className="group relative overflow-hidden bg-bg p-8 md:p-12 min-h-[360px] flex flex-col"
                >
                  <div className="absolute inset-0 grid-bg opacity-[0.035] pointer-events-none" />
                  <span className="absolute right-6 top-6 md:right-10 md:top-10 text-7xl md:text-9xl font-black text-accent opacity-[0.03] leading-none select-none">
                    0{idx + 1}
                  </span>

                  <div className="relative z-10 flex items-start justify-between gap-6 mb-12">
                    <div className="w-14 h-14 border border-border bg-card flex items-center justify-center text-accent">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <div className="text-right">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.3em] text-accent mb-2">
                        {details.label}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-widest text-text-dim">
                        {details.metric}
                      </span>
                    </div>
                  </div>

                  <p className="relative z-10 text-2xl md:text-4xl font-black text-text-main leading-tight uppercase mb-8">
                    {ach}
                  </p>

                  <div className="relative z-10 flex flex-wrap gap-2 mb-8">
                    {details.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="border border-accent/30 bg-accent/5 px-3 py-2 font-mono text-[9px] font-black uppercase tracking-[0.22em] text-accent shadow-[0_0_16px_rgba(0,255,157,0.08)]"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <div className="relative z-10 mt-auto pt-6 border-t border-border">
                    <p className="text-text-muted text-base leading-relaxed">
                      {details.note}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Development Workflow / Process */}
        <section className="py-24 md:py-48 border-t border-border overflow-hidden">
          <SectionHeader label="Workflow" title="System Process" />
          <div className="grid grid-cols-1 md:grid-cols-4 border border-border bg-border gap-px">
            {WORKFLOW_STEPS.map((step) => (
              <motion.div 
                key={step.id} 
                whileHover={{ backgroundColor: "var(--accent)" }}
                className="bg-bg p-12 group transition-all duration-500"
              >
                <span className="font-mono text-xs font-black text-accent group-hover:text-black transition-colors block mb-8">STEP_{step.id}</span>
                <h4 className="text-4xl font-black text-text-main group-hover:text-black transition-colors mb-6">{step.title}</h4>
                <p className="text-text-muted group-hover:text-black/70 transition-colors font-mono text-[10px] leading-relaxed uppercase tracking-wider">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="text-center py-24 md:py-48 relative overflow-hidden flex flex-col items-center border-t border-border">
          <div className="absolute inset-0 grid-bg opacity-5 -z-10" />
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="relative z-10 max-w-4xl"
          >
            <span className="text-accent font-mono text-xs mb-8 md:mb-12 block tracking-[0.5em] uppercase animate-pulse">Awaiting Connection</span>
            <h3 className="text-4xl md:text-9xl font-black text-text-main mb-16 md:mb-24 leading-[0.85] uppercase tracking-tighter">
              Let's craft the <br className="hidden sm:block"/>
              <span className="text-accent underline decoration-white/10 italic">Invisible.</span>
            </h3>
            
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center w-full px-4 sm:px-0">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`mailto:${email}`} 
                className="bg-accent text-black px-8 md:px-12 py-5 md:py-8 text-lg font-black uppercase tracking-widest shadow-2xl hover:shadow-accent/50 transition-all text-center"
              >
                Initiate Project
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`https://${linkedin}`}
                target="_blank"
                className="border border-accent text-accent px-8 md:px-12 py-5 md:py-8 text-lg font-black uppercase tracking-widest hover:bg-accent/10 transition-all text-center"
              >
                LinkedIn Profile
              </motion.a>
            </div>
          </motion.div>
        </section>

        <footer className="pt-16 md:pt-24 pb-12 mt-20 md:mt-24 relative overflow-hidden border-t border-accent/40">
          <div className="absolute -bottom-8 left-0 right-0 select-none pointer-events-none opacity-[0.04] flex overflow-hidden">
            <div className="marquee-content flex gap-8">
              {[1, 2, 3, 4].map((i) => (
                <span key={i} className="text-[18vw] font-black uppercase tracking-tighter leading-none whitespace-nowrap">
                  BUILD / SHIP / SCALE / &nbsp;
                </span>
              ))}
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-12 lg:gap-20 pb-20 md:pb-24">
              <div className="lg:col-span-6 flex flex-col justify-between gap-10">
                <div className="space-y-8">
                  <div className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.28em] text-text-muted">
                    <span className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_14px_var(--accent)]" />
                    Open to opportunities
                  </div>
                  <h2 className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] text-text-main max-w-3xl">
                    Let's build
                    <span className="block text-accent">the future.</span>
                  </h2>
                  <p className="text-text-muted text-lg md:text-xl leading-relaxed max-w-xl">
                    Turning focused ideas into reliable products, clean interfaces, and production-ready web systems.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border border border-border max-w-2xl overflow-hidden">
                  <motion.a
                    href={`mailto:${email}`}
                    whileHover={{ y: -4 }}
                    className="min-h-[120px] bg-card/80 p-5 md:p-6 flex items-center gap-4 group"
                  >
                    <span className="h-12 w-12 bg-accent text-black flex items-center justify-center shrink-0">
                      <Mail size={22} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.28em] text-text-dim mb-1">Drop a mail</span>
                      <span className="block text-text-main font-black text-sm md:text-base truncate group-hover:text-accent transition-colors">{email}</span>
                    </span>
                  </motion.a>
                  <motion.button
                    whileHover={{ y: -4 }}
                    onClick={() => {
                      navigator.clipboard.writeText(phone);
                      showToast('Phone_Copied');
                    }}
                    className="min-h-[120px] bg-card/80 p-5 md:p-6 flex items-center gap-4 group text-left"
                  >
                    <span className="h-12 w-12 border border-accent/30 text-accent flex items-center justify-center shrink-0">
                      <Phone size={22} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.28em] text-text-dim mb-1">Direct line</span>
                      <span className="block text-text-main font-black text-sm md:text-base group-hover:text-accent transition-colors">{phone}</span>
                    </span>
                  </motion.button>
                </div>
              </div>

              <div className="lg:col-span-6 flex h-full flex-col">
                <div className="mb-7 flex items-center justify-between gap-4">
                  <h3 className="text-2xl md:text-3xl font-black text-text-main tracking-tight">Connect on Socials</h3>
                  <span className="hidden sm:inline-flex font-mono text-[9px] uppercase tracking-[0.28em] text-text-dim">Verified channels</span>
                </div>
                <div className="grid flex-1 grid-rows-3 gap-px bg-border border border-border overflow-hidden">
                  {[
                    { label: "LinkedIn", meta: "Professional updates", href: `https://${linkedin}`, icon: Linkedin },
                    { label: "GitHub", meta: "Code and projects", href: `https://${github}`, icon: Github },
                    { label: "Instagram", meta: "Behind the builds", href: `https://${instagram}`, icon: Instagram }
                  ].map(({ label, meta, href, icon: Icon }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      whileHover={{ x: 8 }}
                      className="group flex min-h-[120px] items-center justify-between gap-4 sm:gap-6 bg-card/70 hover:bg-accent/5 hover:border-accent/30 p-5 sm:p-6 md:p-8 transition-colors"
                    >
                      <span className="flex items-center gap-5 min-w-0">
                        <Icon size={26} className="text-text-dim group-hover:text-accent transition-colors shrink-0" />
                        <span className="min-w-0">
                          <span className="block text-xl sm:text-2xl md:text-3xl font-black text-text-main group-hover:text-accent transition-colors">{label}</span>
                          <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-text-dim mt-1 truncate">{meta}</span>
                        </span>
                      </span>
                      <ArrowRight size={22} className="-rotate-45 text-text-dim group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all shrink-0" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-border relative z-10">
              <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 text-[10px] font-mono text-text-dim uppercase tracking-[0.2em]">
                <span>© 2026 Ayush Garg. All rights reserved.</span>
              </div>
              
              <div className="flex items-center gap-8 text-[10px] font-mono text-text-muted uppercase tracking-[0.2em]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-accent rounded-full shadow-[0_0_10px_var(--accent)]" />
                  <span>Available for projects</span>
                </div>
                <button
                  type="button"
                  className="hidden sm:flex items-center gap-2 opacity-50 hover:opacity-100 hover:text-accent transition-all"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  Back to top
                  <ArrowRight size={12} className="-rotate-90" />
                </button>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

// Helper icons
const MapPin = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
