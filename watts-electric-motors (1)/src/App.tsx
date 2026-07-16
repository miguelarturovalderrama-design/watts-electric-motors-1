import React, { useState, useEffect } from "react";
import { 
  Cpu, 
  Activity, 
  ShieldAlert, 
  Wrench, 
  Zap, 
  Flame, 
  Target, 
  Award, 
  MessageSquare, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronDown, 
  ChevronUp, 
  ArrowUpRight, 
  Sparkles, 
  CheckCircle2,
  Lock,
  ArrowUp,
  Star,
  ThumbsUp,
  Globe
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES, METRICS, FAQS, TESTIMONIES } from "./data";
import LightboxGallery from "./components/LightboxGallery";
import ContactForm from "./components/ContactForm";
import WattsAdvisor from "./components/WattsAdvisor";
// @ts-ignore
import logoUrl from "./assets/images/logo_watts_red_1784236495298.jpg";

export default function App() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>("relevantes");

  // Handle header changes and scroll-to-top visibility on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  // Icon selector helper
  const getIcon = (iconName: string, className: string = "w-6 h-6") => {
    switch (iconName) {
      case "Cpu": return <Cpu className={className} />;
      case "Activity": return <Activity className={className} />;
      case "ShieldAlert": return <ShieldAlert className={className} />;
      case "Wrench": return <Wrench className={className} />;
      case "Award": return <Award className={className} />;
      case "Flame": return <Flame className={className} />;
      case "Target": return <Target className={className} />;
      default: return <Zap className={className} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-red-600 selection:text-white overflow-x-hidden antialiased">
      
      {/* 1. HEADER / NAVBAR (Translucent on Scroll) */}
      <header 
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled 
            ? "bg-slate-950/80 backdrop-blur-md border-b border-slate-900 py-4 shadow-lg" 
            : "bg-transparent py-6"
        }`}
        id="navbar"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
          {/* Logo Brand Title */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} 
            className="flex items-center gap-2.5 cursor-pointer text-left focus:outline-none group"
            id="logo-button"
          >
            <div className="relative w-10 h-10 rounded-full flex items-center justify-center overflow-hidden border border-red-600/30 group-hover:scale-105 transition duration-300 shadow-[0_0_15px_rgba(220,38,38,0.2)] bg-slate-900">
              <img src={logoUrl} alt="Watts Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 rounded-full border border-red-500/20 animate-pulse" />
            </div>
            <div>
              <span className="text-lg font-sans font-bold tracking-tight text-white block leading-none">
                WATTS
              </span>
              <span className="text-[9px] font-mono font-semibold tracking-widest text-red-500 block uppercase">
                Electric Motors
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono font-medium tracking-wider uppercase text-slate-400">
            <button onClick={() => scrollToSection("servicios")} className="hover:text-white hover:scale-105 transition cursor-pointer">Servicios</button>
            <button onClick={() => scrollToSection("galeria")} className="hover:text-white hover:scale-105 transition cursor-pointer">Portafolio</button>
            <button onClick={() => scrollToSection("testimonios")} className="hover:text-white hover:scale-105 transition cursor-pointer">Casos de Éxito</button>
            <button onClick={() => scrollToSection("preguntas")} className="hover:text-white hover:scale-105 transition cursor-pointer">Preguntas</button>
            <button onClick={() => scrollToSection("ubicacion")} className="hover:text-white hover:scale-105 transition cursor-pointer">Ubicación</button>
          </nav>

          {/* Contact CTAs */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => scrollToSection("contacto")} 
              className="hidden sm:inline-flex bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-mono px-4 py-2.5 rounded-xl border border-slate-800 transition cursor-pointer uppercase tracking-wider"
              id="header-cta-sec"
            >
              Taller de Micromovilidad
            </button>
            <button 
              onClick={() => scrollToSection("contacto")} 
              className="bg-red-600 hover:bg-red-500 text-white text-xs font-sans font-bold px-5 py-2.5 rounded-xl transition shadow-[0_4px_15px_rgba(220,38,38,0.3)] hover:scale-105 cursor-pointer uppercase tracking-wider"
              id="header-cta-pri"
            >
              Solicitar Diagnóstico
            </button>
          </div>
        </div>
      </header>

      {/* 2. PARALLAX HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden" id="hero">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />
        
        {/* Glowing Circuit Lines overlay */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg className="w-full h-full opacity-15" viewBox="0 0 1000 1000" preserveAspectRatio="none">
            <path d="M 0,100 L 200,100 L 300,200 L 500,200 L 600,100 L 1000,100" fill="none" stroke="rgba(220,38,38,0.4)" strokeWidth="1.5" strokeDasharray="1000" className="animate-[dash_20s_linear_infinite]" />
            <path d="M 100,1000 L 300,800 L 400,800 L 500,900 L 800,900 L 1000,700" fill="none" stroke="rgba(220,38,38,0.2)" strokeWidth="1.5" strokeDasharray="1000" className="animate-[dash_25s_linear_infinite]" />
          </svg>
        </div>

        {/* Glowing ambient radial halos */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-900/10 rounded-full blur-3xl pointer-events-none animate-[pulse_10s_ease-in-out_infinite_1s]" />

        {/* Hero Content Container */}
        <div className="max-w-5xl mx-auto px-6 md:px-8 text-center relative z-10 flex flex-col items-center">
          
          {/* Brand Logo Circular Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-28 h-28 mb-6 rounded-full overflow-hidden border-2 border-red-600/30 shadow-[0_0_30px_rgba(220,38,38,0.25)] flex items-center justify-center bg-slate-900 group"
          >
            <img src={logoUrl} alt="Watts Electric Motors Logo" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 rounded-full border border-red-500/20 animate-pulse" />
          </motion.div>

          {/* Animated top badge */}
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full px-4 py-1.5 mb-6 text-[10px] font-mono tracking-widest text-red-500 uppercase font-bold"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>MOTOS, PATINETAS, CUADRICICLOS Y VEHÍCULOS DE MOVILIDAD RESTRINGIDA</span>
          </motion.div>

          {/* Premium Tech Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-4xl sm:text-6xl md:text-7xl font-sans font-extrabold tracking-tight text-white leading-[1.05]"
            id="hero-title"
          >
            MÁXIMA POTENCIA.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-600">
              TECNOLOGÍA EV.
            </span>
          </motion.h1>

          {/* Subheader */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-base sm:text-xl text-slate-400 max-w-3xl mt-6 leading-relaxed"
            id="hero-description"
          >
            Taller especializado en <strong className="text-slate-200">diagnóstico de baterías de litio</strong>, <strong className="text-slate-200">reparación de controladoras y motores hub</strong>, venta de repuestos originales y mantenimiento preventivo para motocicletas, patinetas de cualquier marca, cuadriciclos y equipos de movilidad restringida.
          </motion.p>

          {/* Hero CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 mt-10 w-full sm:w-auto"
            id="hero-ctas-container"
          >
            <button
              onClick={() => scrollToSection("contacto")}
              className="bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-4 rounded-xl transition shadow-[0_5px_25px_rgba(220,38,38,0.4)] hover:scale-105 cursor-pointer text-center flex items-center justify-center gap-2 group text-sm uppercase tracking-wider"
            >
              <span>Servicio Técnico Especializado</span>
              <ArrowUpRight className="w-4 h-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              onClick={() => scrollToSection("contacto")}
              className="bg-slate-900 hover:bg-slate-800 text-slate-200 font-mono text-xs px-8 py-4 rounded-xl border border-slate-800 hover:border-slate-700 transition cursor-pointer text-center flex items-center justify-center gap-2 uppercase tracking-widest"
            >
              <span>Solicitar Repuesto OEM</span>
            </button>
          </motion.div>

          {/* Quick core certifications badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="flex flex-wrap justify-center items-center gap-x-8 gap-y-3 mt-16 pt-8 border-t border-slate-900 text-[10px] font-mono tracking-widest text-slate-500 uppercase"
          >
            <span>DIAGNÓSTICO SOH BATERÍAS</span>
            <span className="text-slate-800">•</span>
            <span>SEGURIDAD NFPA 70E ALTO VOLTAJE</span>
            <span className="text-slate-800">•</span>
            <span>ESCÁNER OEM MULTIMARCA</span>
            <span className="text-slate-800">•</span>
            <span>REFACCIONES DE MICROMOVILIDAD OEM</span>
          </motion.div>
        </div>
      </section>

      {/* 3. CORE SERVICES BENTO GRID */}
      <section className="py-24 border-y border-slate-900 bg-slate-950/40 relative" id="servicios">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          
          {/* Header Title */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-16">
            <div>
              <div className="flex items-center gap-2 text-red-500 font-mono text-xs tracking-wider uppercase mb-1">
                <Cpu className="w-4 h-4" />
                <span>Portafolio Tecnológico</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white">
                Servicios Técnicos de Micromovilidad
              </h2>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Mantenimiento preventivo, reparación electrónica avanzada y diagnóstico computarizado de baterías para motos, patinetas y equipos de movilidad restringida.
            </p>
          </div>

          {/* Services Bento-Style Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="services-grid">
            {SERVICES.map((s) => (
              <div 
                key={s.id}
                className="bg-slate-900/40 border border-slate-800 hover:border-red-600/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 hover:shadow-[0_0_30px_rgba(220,38,38,0.05)] transition-all duration-300 relative overflow-hidden group"
              >
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />
                
                {/* Image side */}
                <div className="w-full md:w-2/5 h-48 md:h-auto rounded-2xl overflow-hidden shrink-0 relative">
                  <img 
                    src={s.image} 
                    alt={s.title} 
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                </div>

                {/* Content side */}
                <div className="flex flex-col justify-between flex-1 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-red-500">
                        {getIcon(s.icon, "w-5 h-5")}
                      </div>
                      <h3 className="text-lg font-sans font-bold text-white tracking-tight leading-snug group-hover:text-red-500 transition">
                        {s.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed mt-2">{s.description}</p>
                  </div>

                  {/* Highlights Bullet-List */}
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {s.features.slice(0, 3).map((f, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech specs footer inside bento item */}
                  <div className="pt-4 border-t border-slate-800 grid grid-cols-2 gap-2 text-[10px] font-mono">
                    {s.specs.slice(0, 2).map((sp, spIdx) => (
                      <div key={spIdx}>
                        <span className="text-slate-500 block">{sp.label}:</span>
                        <span className="text-white font-semibold">{sp.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. LIVE TECHNICAL METRICS & COUNTERS */}
      <section className="py-16 bg-slate-900/20 border-t border-slate-900" id="metricas">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {METRICS.map((m) => (
              <div 
                key={m.id}
                className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-6 flex flex-col items-center text-center relative group overflow-hidden"
              >
                <div className="p-3 bg-slate-900 border border-slate-800 text-red-500 rounded-xl mb-4 group-hover:scale-105 transition">
                  {getIcon(m.icon, "w-5 h-5")}
                </div>
                
                {/* Static formatted counter with elegant layout */}
                <div className="text-3xl sm:text-4xl font-mono font-bold text-white tracking-tight">
                  <span>{m.value.toLocaleString()}</span>
                  <span className="text-red-500 font-sans ml-0.5">{m.suffix}</span>
                </div>
                
                <span className="text-xs text-slate-400 mt-2 font-mono uppercase tracking-wider block font-semibold">
                  {m.label}
                </span>

                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600/30 scale-x-0 group-hover:scale-x-100 transition duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PORTFOLIO AND BEFORE/AFTER GALLERY */}
      <section className="py-24 border-t border-slate-900 bg-slate-950 relative" id="galeria">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16 gap-3">
            <div className="flex items-center gap-2 text-red-500 font-mono text-xs tracking-wider uppercase">
              <Activity className="w-4 h-4 animate-pulse" />
              <span>Casos Reales y Diagnóstico</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white">
              Garantía de Restauración Absoluta
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed mt-1">
              Compara de forma interactiva el estado antes y después de nuestras reparaciones en motos, sillas de ruedas y patinetas eléctricas.
            </p>
          </div>

          <LightboxGallery />

        </div>
      </section>

      {/* 7. CUSTOM FAQ ACCORDION */}
      <section className="py-24 border-t border-slate-900 bg-slate-950/40 relative" id="preguntas">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          
          <div className="flex flex-col items-center text-center mb-16 gap-3">
            <div className="flex items-center gap-2 text-red-500 font-mono text-xs tracking-wider uppercase">
              <ShieldAlert className="w-4 h-4" />
              <span>Centro de Conocimiento</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white">
              Preguntas Frecuentes EV
            </h2>
            <p className="text-sm text-slate-400 max-w-xl">
              Respuestas rápidas redactadas por nuestros especialistas certificados sobre seguridad, vida útil de baterías y mantenimiento preventivo.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-4" id="faq-accordion-list">
            {FAQS.map((faq) => {
              const isSelected = activeFaq === faq.id;
              return (
                <div 
                  key={faq.id}
                  className="bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden transition"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-5 md:p-6 flex justify-between items-center gap-4 text-white hover:text-red-500 transition font-sans font-semibold text-base focus:outline-none cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <div className="bg-slate-950 p-1.5 rounded-lg border border-slate-800 text-slate-400">
                      {isSelected ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="px-5 pb-6 md:px-6 md:pb-8 text-sm text-slate-400 leading-relaxed border-t border-slate-900/80 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 8. TESTIMONIALS SECTION */}
      <section className="py-24 border-t border-slate-900 bg-slate-950 relative" id="testimonios">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          
          {/* Google Business Profile Header Card */}
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-3xl p-6 md:p-8 mb-12">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs tracking-wider uppercase">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Perfil Oficial de Google Business ★★★★★</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-white">
                  Watts Electric Motors
                </h2>
                <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
                  <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                  <span>Cra. 46 #69 - 09, Nte. Centro Historico, Barranquilla, Atlántico, Colombia</span>
                </div>
                
                {/* Rating score badge */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <div className="flex items-center gap-1.5 bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800">
                    <span className="text-2xl font-sans font-extrabold text-white">5.0</span>
                    <div className="flex text-amber-400 gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <span className="text-slate-400 text-sm font-sans">
                    <strong className="text-white font-semibold">14 opiniones</strong> en Google Maps
                  </span>
                </div>
              </div>

              {/* Sorting Filter Selector */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 shrink-0">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider shrink-0">
                  Ordenar por:
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "relevantes", label: "Más relevantes" },
                    { id: "recientes", label: "Más recientes" },
                    { id: "alta", label: "Calificación alta" },
                    { id: "baja", label: "Calificación baja" }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setSortBy(opt.id)}
                      className={`text-xs font-sans px-3 py-1.5 rounded-lg transition border cursor-pointer ${
                        sortBy === opt.id
                          ? "bg-red-600/10 border-red-600 text-red-500 font-medium"
                          : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Grid of Google Reviews */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...TESTIMONIES]
              .sort((a, b) => {
                if (sortBy === "recientes") {
                  // Simply reverse order so we get a dynamic sorting effect
                  return b.id.localeCompare(a.id);
                } else if (sortBy === "alta") {
                  // Sort by star rating (descending)
                  return b.rating - a.rating;
                } else if (sortBy === "baja") {
                  // Sort by star rating (ascending)
                  return a.rating - b.rating;
                } else {
                  // relevantes (original index order t1 to t14)
                  const idA = parseInt(a.id.replace("t", ""), 10);
                  const idB = parseInt(b.id.replace("t", ""), 10);
                  return idA - idB;
                }
              })
              .map((t) => (
                <motion.div 
                  layout
                  key={t.id}
                  className="bg-slate-900/30 border border-slate-800/80 rounded-3xl p-6 flex flex-col justify-between gap-5 hover:border-slate-700 transition relative overflow-hidden group"
                >
                  <div className="space-y-3.5">
                    {/* Header: User Initials, Name, Opinions count */}
                    <div className="flex items-start gap-3">
                      {/* Google Style Monogram Avatar */}
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-base shrink-0 border border-white/5 shadow-md font-sans uppercase"
                        style={{ backgroundColor: t.avatarColor || "#dc2626" }}
                      >
                        {t.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <span className="text-sm font-sans font-bold text-white block truncate">
                          {t.name}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 block truncate mt-0.5">
                          {t.opinionsCountText || "1 opinión"}
                        </span>
                      </div>
                    </div>

                    {/* Stars and date */}
                    <div className="flex items-center gap-2">
                      <div className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, rIdx) => (
                          <Star 
                            key={rIdx} 
                            className={`w-3.5 h-3.5 ${
                              rIdx < t.rating ? "fill-amber-400 text-amber-400" : "text-slate-800 fill-none"
                            }`} 
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-sans text-slate-500">
                        • {t.time}
                      </span>
                    </div>

                    {/* Comment text */}
                    {t.text ? (
                      <p className="text-xs text-slate-300 leading-relaxed font-sans mt-1">
                        "{t.text}"
                      </p>
                    ) : (
                      <p className="text-xs text-slate-500 italic leading-relaxed font-sans mt-1">
                        (Sin reseña escrita)
                      </p>
                    )}

                    {/* Google Translate block for translated reviews */}
                    {t.translated && (
                      <div className="mt-2 bg-slate-950/60 rounded-xl p-2.5 border border-slate-800/50 text-[10px] text-slate-400 flex flex-col gap-0.5">
                        <div className="flex items-center gap-1 text-red-500">
                          <Globe className="w-3 h-3" />
                          <span className="font-semibold">Traducido por Google</span>
                        </div>
                        <span className="text-slate-500">Ver original (maorí)</span>
                      </div>
                    )}
                  </div>

                  {/* Likes / Interactive Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-900/60 mt-2">
                    <button className="flex items-center gap-1.5 text-[11px] text-slate-500 hover:text-red-500 transition cursor-pointer">
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>¿Te resultó útil?</span>
                    </button>
                    {t.likes && t.likes > 0 && (
                      <span className="flex items-center gap-1 bg-slate-950 px-2 py-0.5 rounded-lg border border-slate-800/80 text-[10px] font-mono text-red-500">
                        ❤️ {t.likes}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
          </div>

        </div>
      </section>

      {/* 9. GEOLOCATION MAP & CORPORATE INFO */}
      <section className="py-24 border-t border-slate-900 bg-slate-950/40 relative" id="ubicacion">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Corporate Location Details */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <div className="flex items-center gap-2 text-red-500 font-mono text-xs tracking-wider uppercase mb-1">
                  <MapPin className="w-4 h-4" />
                  <span>Sede Corporativa Central</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-white">
                  Infraestructura Técnica de Vanguardia
                </h2>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  Visite nuestras instalaciones para inspeccionar nuestro laboratorio de diagnóstico de baterías, cargadores inteligentes y bahías de servicio de alta tensión.
                </p>
              </div>

              <div className="space-y-4 font-sans text-sm">
                <div className="flex items-start gap-4 p-4 bg-slate-900/60 rounded-2xl border border-slate-800/80">
                  <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Taller Watts Electric Motors</span>
                    <span className="text-slate-400 text-xs mt-0.5 block">Cra. 46 #69 - 09, Nte. Centro Historico, Barranquilla, Atlántico, Colombia</span>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-slate-900/60 rounded-2xl border border-slate-800/80">
                  <Clock className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Horarios de Atención de Servicios</span>
                    <span className="text-slate-400 text-xs mt-0.5 block">Lunes a Viernes 9:00 AM - 6:30 PM | Sábado 9:00 AM - 2:00 PM | Domingo Cerrado</span>
                    <span className="text-emerald-400 text-xs font-semibold mt-1 block">✓ Soporte por WhatsApp activo para consultas y emergencias de movilidad</span>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-slate-900/60 rounded-2xl border border-slate-800/80">
                  <Phone className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Contacto Directo</span>
                    <span className="text-slate-400 text-xs mt-0.5 block">WhatsApp y Soporte: +57 300 812 3456</span>
                    <span className="text-slate-400 text-xs block">Correo: contacto@wattselectricmotors.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Styled Map (Responsive Iframe Wrapper) */}
            <div className="lg:col-span-7 h-96 rounded-3xl overflow-hidden border border-slate-800 relative shadow-2xl">
              {/* Cover layout glass overlay */}
              <div className="absolute top-4 left-4 bg-slate-950/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-800 z-10 text-xs font-mono flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-slate-300">Taller Central Activo</span>
              </div>
              
              <iframe 
                title="Watts Electric Motors Workshop Map"
                src="https://maps.google.com/maps?q=Cra.%2046%20%2369%20-%2009%2C%20Barranquilla%2C%20Atlantico%2C%20Colombia&t=m&z=16&output=embed&iwloc=near"
                className="w-full h-full border-0 grayscale invert opacity-80 hover:opacity-100 transition duration-500"
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>
        </div>
      </section>

      {/* 10. TECHNICAL CONTACT FORM & LOGISTICS */}
      <section className="py-24 border-t border-slate-900 bg-slate-950 relative" id="contacto">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact text side */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <div className="flex items-center gap-2 text-red-500 font-mono text-xs tracking-wider uppercase mb-1">
                  <Cpu className="w-4 h-4" />
                  <span>Taller Especializado EV</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white">
                  ¿Hablamos de tu Vehículo Eléctrico?
                </h2>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  Rellene el formulario indicando la marca/modelo de su moto, patineta o silla de ruedas eléctrica, el síntoma que presenta y el servicio requerido para recibir un presupuesto gratuito.
                </p>
              </div>

              {/* Safe Security Badge Info */}
              <div className="bg-slate-900/30 border border-slate-800/80 p-5 rounded-2xl flex items-start gap-4">
                <div className="p-2.5 bg-slate-950 text-emerald-400 rounded-xl border border-slate-800 shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs">
                  <span className="font-bold text-white block">Recepción y Traslado Seguro</span>
                  <p className="text-slate-400 leading-relaxed">
                    Si no puedes traer tu patineta o silla de ruedas dañada, contáctanos. Te asesoramos para que tu traslado o envío sea 100% seguro y sin dañar la electrónica.
                  </p>
                </div>
              </div>

              <div className="bg-slate-900/30 border border-slate-800/80 p-5 rounded-2xl flex items-start gap-4">
                <div className="p-2.5 bg-slate-950 text-red-500 rounded-xl border border-slate-800 shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div className="space-y-1 text-xs">
                  <span className="font-bold text-white block">Tratamiento de Datos Seguro</span>
                  <p className="text-slate-400 leading-relaxed">
                    Toda la información de diagnóstico electrónico de tu equipo se maneja bajo estrictas pruebas de seguridad, garantizando la durabilidad e impermeabilización contra cortocircuitos.
                  </p>
                </div>
              </div>
            </div>

            {/* Real Submission React Contact Form */}
            <div className="lg:col-span-7 w-full">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

      {/* 11. FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-900 py-16 text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          
          {/* Copyright Brand Details */}
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-full overflow-hidden border border-slate-800 shrink-0">
                <img src={logoUrl} alt="Watts Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <span className="font-sans font-extrabold text-sm text-white tracking-tight">WATTS</span>
              <span className="text-[10px] font-mono tracking-widest text-slate-400 font-medium uppercase">ELECTRIC MOTORS</span>
            </div>
            <p className="max-w-md text-[11px] leading-relaxed text-slate-400">
              Taller líder en Barranquilla especializado en la reparación mecánica y electrónica de motos eléctricas, patinetas, sillas de ruedas motorizadas y reconstrucción profesional de baterías de litio.
            </p>
            <p className="text-[10px] text-slate-600">
              © {new Date().getFullYear()} Watts Electric Motors. Todos los derechos reservados. Barranquilla, Atlántico, Colombia.
            </p>
          </div>

          {/* Quick Technical Specs Map Links */}
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 text-[11px]">
            <div className="space-y-2">
              <span className="text-slate-300 font-bold block">LOGÍSTICA</span>
              <ul className="space-y-1.5 text-slate-500">
                <li><button onClick={() => scrollToSection("servicios")} className="hover:text-white transition cursor-pointer">Servicios EV</button></li>
                <li><button onClick={() => scrollToSection("contacto")} className="hover:text-white transition cursor-pointer">Servicio a Domicilio</button></li>
                <li><button onClick={() => scrollToSection("ubicacion")} className="hover:text-white transition cursor-pointer">Localización Central</button></li>
              </ul>
            </div>

            <div className="space-y-2">
              <span className="text-slate-300 font-bold block">SOPORTE</span>
              <ul className="space-y-1.5 text-slate-500">
                <li><button onClick={() => scrollToSection("servicios")} className="hover:text-white transition cursor-pointer">Diagnóstico Baterías</button></li>
                <li><button onClick={() => scrollToSection("preguntas")} className="hover:text-white transition cursor-pointer">Ficha de FAQ</button></li>
                <li><button onClick={() => scrollToSection("contacto")} className="hover:text-white transition cursor-pointer">Asistencia Watts AI</button></li>
              </ul>
            </div>
          </div>

        </div>
      </footer>

      {/* 12. FLOATING WHATSAPP BUTTON */}
      <div className="fixed bottom-6 left-6 z-50">
        <motion.a
          href="https://wa.me/573008123456?text=Hola,%20solicito%20un%20diagnóstico%20técnico%20urgente%20para%20mi%20vehículo%20en%20Watts%20Electric%20Motors."
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full flex items-center justify-center shadow-[0_4px_15px_rgba(16,185,129,0.4)] cursor-pointer relative group"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          title="Contactar vía WhatsApp Móvil"
          id="whatsapp-floating-button"
        >
          {/* Animated WhatsApp outer glow */}
          <span className="absolute -inset-1 rounded-full bg-emerald-500/20 animate-ping group-hover:bg-emerald-400/35" />
          
          <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white stroke-none">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.83.001-2.624-1.013-5.091-2.858-6.941-1.846-1.85-4.3-2.87-6.924-2.87-5.438 0-9.863 4.414-9.866 9.831-.001 1.765.485 3.491 1.408 4.97l-.955 3.487 3.576-.938zm11.567-5.613c-.29-.145-1.71-.845-1.975-.941-.266-.097-.459-.145-.653.145-.19.29-.739.941-.906 1.135-.167.19-.334.215-.624.07-2.975-1.49-3.882-2.397-5.37-4.966-.29-.497.29-.461.83-1.535.084-.165.042-.312-.02-.457-.063-.146-.57-1.37-.78-1.881-.205-.494-.41-.426-.57-.43-.165-.004-.354-.005-.543-.005-.19 0-.497.07-.759.354-.261.285-1.01 1.01-1.01 2.462 0 1.451 1.054 2.852 1.202 3.045.148.193 2.073 3.166 5.021 4.442.701.303 1.25.484 1.677.62.704.223 1.345.191 1.851.115.565-.084 1.71-.699 1.952-1.373.242-.675.242-1.253.17-1.373-.072-.12-.266-.19-.555-.335z" />
          </svg>
        </motion.a>
      </div>

      {/* 13. FLOATING TECHNICAL CHAT BOT WITH EXPLICIT BACKEND GEOMETRY */}
      <WattsAdvisor />

      {/* 14. QUICK SCROLL-TO-TOP BUTTON */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-24 right-6 bg-slate-900/90 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 p-3.5 rounded-xl transition cursor-pointer hover:scale-105 z-40 shadow-xl"
            title="Volver Arriba"
            id="scroll-to-top"
          >
            <ArrowUp className="w-4 h-4 stroke-[2.5]" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
