import React, { useState } from "react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";
import { X, ChevronLeft, ChevronRight, Eye, RefreshCw, Layers } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function LightboxGallery() {
  const [filter, setFilter] = useState<string>("all");
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  
  // Custom states for each card to control the Before/After slide position (percentage: 0 to 100)
  const [sliderPositions, setSliderPositions] = useState<{ [key: string]: number }>({
    g1: 50,
    g2: 50,
    g3: 50,
    g4: 50
  });

  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Filter items
  const filteredItems = filter === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === filter);

  // Handle slide movement
  const handleMouseMove = (id: string, e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
    setSliderPositions((prev) => ({ ...prev, [id]: percentage }));
  };

  const handleTouchMove = (id: string, e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
      setSliderPositions((prev) => ({ ...prev, [id]: percentage }));
    }
  };

  const openLightbox = (id: string) => {
    const globalIndex = GALLERY_ITEMS.findIndex((item) => item.id === id);
    if (globalIndex !== -1) {
      setActiveLightboxIndex(globalIndex);
    }
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev! + 1) % GALLERY_ITEMS.length);
    }
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev! - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  const categories = [
    { value: "all", label: "Todo" },
    { value: "repair", label: "Reparación" },
    { value: "diagnostics", label: "Diagnóstico" },
    { value: "parts", label: "Repuestos y Carga" },
    { value: "maintenance", label: "Mantenimiento" }
  ];

  return (
    <div className="flex flex-col gap-8" id="gallery-root">
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-3" id="gallery-categories-container">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setFilter(cat.value)}
            className={`px-5 py-2.5 rounded-xl text-xs font-mono font-medium tracking-wide uppercase transition border cursor-pointer ${
              filter === cat.value
                ? "bg-red-600 text-white border-red-600 font-bold shadow-[0_0_15px_rgba(220,38,38,0.3)]"
                : "bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800/80 hover:text-white"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid of Cards */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
        id="gallery-grid"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => {
            const currentPos = sliderPositions[item.id] || 50;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="bg-slate-900/50 border border-slate-800 rounded-3xl overflow-hidden group flex flex-col justify-between"
              >
                {/* Interactive Before/After Split Viewer */}
                <div
                  className="relative h-64 md:h-72 w-full cursor-ew-resize overflow-hidden touch-none"
                  onMouseMove={(e) => handleMouseMove(item.id, e)}
                  onTouchMove={(e) => handleTouchMove(item.id, e)}
                >
                  {/* Before Image (Left Base Layer) */}
                  <div className="absolute inset-0">
                    <img
                      src={item.beforeImage}
                      alt="Antes del mantenimiento"
                      className="w-full h-full object-cover filter grayscale contrast-125 brightness-75"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-red-400 border border-red-500/30 px-3 py-1.5 rounded-lg text-[10px] font-mono tracking-wider uppercase font-semibold">
                      ANTES: Sucio / Dañado
                    </div>
                  </div>

                  {/* After Image (Right Sliding Overlay Layer) */}
                  <div
                    className="absolute inset-y-0 right-0 overflow-hidden"
                    style={{ left: `${currentPos}%` }}
                  >
                    <div
                      className="absolute inset-y-0 right-0 w-full h-full"
                      style={{ width: "100%", transform: "translateX(0)", left: `-${currentPos}%` }}
                    >
                      <img
                        src={item.afterImage}
                        alt="Después del mantenimiento"
                        className="w-full h-full object-cover filter contrast-105 brightness-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 right-4 bg-rose-950/80 backdrop-blur-md text-red-400 border border-red-500/30 px-3 py-1.5 rounded-lg text-[10px] font-mono tracking-wider uppercase font-semibold">
                        DESPUÉS: Reconstruido Watts
                      </div>
                    </div>
                  </div>

                  {/* Slider Control Line Divider Handle */}
                  <div
                    className="absolute inset-y-0 w-1 bg-red-500 pointer-events-none shadow-[0_0_15px_rgba(220,38,38,0.8)]"
                    style={{ left: `${currentPos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-900 border-2 border-red-500 flex items-center justify-center text-red-500 shadow-[0_0_10px_rgba(220,38,38,0.5)]">
                      <Layers className="w-4 h-4 animate-pulse" />
                    </div>
                  </div>

                  {/* Open Lightbox / Tech Specs Button (Hover Triggered) */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-10 pointer-events-none">
                    <span className="text-[10px] font-mono bg-slate-950/90 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-800">
                      Arrastra la barra para comparar
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openLightbox(item.id);
                      }}
                      className="pointer-events-auto bg-red-600 hover:bg-red-500 text-white p-2 rounded-xl transition shadow-[0_4px_12px_rgba(220,38,38,0.3)] hover:scale-105 cursor-pointer"
                      title="Ver Detalles Completos"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Info Footer */}
                <div className="p-6 flex flex-col gap-2">
                  <div className="flex justify-between items-start gap-4">
                    <h4 className="text-lg font-sans font-semibold text-white tracking-tight">{item.title}</h4>
                    <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-slate-800 text-red-400 border border-slate-700/50 uppercase tracking-wider">
                      {item.category === "repair" ? "Reparación" : item.category === "diagnostics" ? "Diagnóstico" : item.category === "parts" ? "Repuestos" : "Mantenimiento"}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                  <div className="mt-2 pt-4 border-t border-slate-800 flex justify-between items-center text-xs font-mono text-slate-400">
                    <span>Especificaciones:</span>
                    <span className="text-red-400 font-semibold">{item.specifications}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* LIGHTBOX MODAL OVERLAY */}
      <AnimatePresence>
        {activeLightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 bg-slate-950/95 z-50 flex items-center justify-center p-4 md:p-8 cursor-zoom-out"
          >
            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col md:flex-row cursor-default"
            >
              {/* Image side */}
              <div className="md:w-1/2 relative bg-slate-950 h-64 md:h-auto flex items-center justify-center">
                <img
                  src={GALLERY_ITEMS[activeLightboxIndex].afterImage}
                  alt={GALLERY_ITEMS[activeLightboxIndex].title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image overlay badge */}
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(220,38,38,0.5)]">
                  Trabajo Concluido
                </div>

                {/* Left/Right Navigation controls inside lightbox */}
                <button
                  onClick={showPrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-slate-900/80 hover:bg-slate-800 text-white p-2.5 rounded-full border border-slate-800 transition cursor-pointer hover:scale-105"
                  title="Anterior"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={showNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-slate-900/80 hover:bg-slate-800 text-white p-2.5 rounded-full border border-slate-800 transition cursor-pointer hover:scale-105"
                  title="Siguiente"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Data/Copy side */}
              <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between bg-slate-900 relative">
                {/* Close Button */}
                <button
                  onClick={closeLightbox}
                  className="absolute top-6 right-6 p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl transition cursor-pointer border border-slate-700/50"
                  title="Cerrar"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex flex-col gap-4">
                  <div>
                    <span className="text-[10px] font-mono bg-rose-950 text-red-400 border border-rose-800/30 px-2.5 py-1 rounded-md uppercase tracking-wider font-semibold">
                      {GALLERY_ITEMS[activeLightboxIndex].category.toUpperCase()}
                    </span>
                    <h3 className="text-xl md:text-2xl font-sans font-bold text-white tracking-tight mt-2.5">
                      {GALLERY_ITEMS[activeLightboxIndex].title}
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block font-semibold">
                      Ficha de Diagnóstico y Restauración:
                    </span>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {GALLERY_ITEMS[activeLightboxIndex].description}
                    </p>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 font-mono text-xs">
                    <div className="flex justify-between border-b border-slate-900 pb-1.5 text-slate-400">
                      <span>Rango Técnico:</span>
                      <span className="text-white font-semibold">{GALLERY_ITEMS[activeLightboxIndex].specifications}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-900 pb-1.5 text-slate-400">
                      <span>Aislamiento Aplicado:</span>
                      <span className="text-red-400 font-semibold">Clase H+ (180°C Máx)</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Balanceo Residual:</span>
                      <span className="text-emerald-400 font-semibold">&lt; 0.4 mm/s RMS (ISO G1.0)</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800 flex justify-between items-center text-[10px] font-mono text-slate-500">
                  <span>Watts Electric Motors Corp.</span>
                  <span>Caso {activeLightboxIndex + 1} de {GALLERY_ITEMS.length}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
