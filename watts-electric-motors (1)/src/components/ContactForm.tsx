import React, { useState } from "react";
import { Send, CheckCircle2, AlertTriangle, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ContactForm() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [vehicleType, setVehicleType] = useState<string>("Patineta / Scooter Eléctrico");
  const [message, setMessage] = useState<string>("");

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setError("Por favor, rellene todos los campos obligatorios.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, phone, vehicleType, message })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Falla al transmitir datos al servidor.");
      }

      setIsSuccess(true);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Lo sentimos, el servidor de contacto está fuera de línea temporalmente. Inténtalo de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setVehicleType("Patineta / Scooter Eléctrico");
    setMessage("");
    setIsSuccess(false);
    setError(null);
  };

  const vehicleOptions = [
    { value: "Patineta / Scooter Eléctrico", label: "Patineta / Scooter Eléctrico (Cualquier Marca)" },
    { value: "Motocicleta Eléctrica", label: "Motocicleta Eléctrica" },
    { value: "Cuadriciclo Eléctrico", label: "Cuadriciclo Eléctrico (Quad / Mini EV)" },
    { value: "Silla de Ruedas Eléctrica", label: "Silla de Ruedas Eléctrica (Movilidad Restringida)" },
    { value: "Scooter de Movilidad", label: "Scooter de Movilidad de 3 o 4 ruedas (Movilidad Restringida)" },
    { value: "Monociclo / Bicicleta EV", label: "Monociclo Eléctrico / Bicicleta Eléctrica" }
  ];

  return (
    <div className="bg-slate-900/40 border border-slate-800/80 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden" id="contact-form-container">
      {/* Visual background accents */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-red-600/5 rounded-full blur-2xl pointer-events-none" />

      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form
            key="contact-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-name" className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                Nombre Completo / Propietario <span className="text-red-500">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Juan Pérez"
                className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 text-slate-100 placeholder-slate-600 transition"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-email" className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                  Correo Electrónico <span className="text-red-500">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                   value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="juan.perez@ejemplo.com"
                  className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 text-slate-100 placeholder-slate-600 transition"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-phone" className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                  Teléfono / WhatsApp Móvil <span className="text-red-500">*</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+57 300 123 4567"
                  className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 text-slate-100 placeholder-slate-600 transition"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-vehicletype" className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                Tipo de Vehículo Eléctrico <span className="text-red-500">*</span>
              </label>
              <select
                id="contact-vehicletype"
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 text-slate-100 transition"
              >
                {vehicleOptions.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-slate-950">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-message" className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                Descripción del Diagnóstico / Síntomas o Repuesto Requerido <span className="text-red-500">*</span>
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describa la falla (no enciende, parpadea error, perdió fuerza, la batería dura poco, requiere mantenimiento preventivo, lavado dieléctrico o impermeabilización, etc.) e indique la marca/modelo de su moto o bicicleta..."
                className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-600 text-slate-100 placeholder-slate-600 resize-none transition leading-relaxed"
              />
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-red-950/20 border border-red-900/30 text-red-300 text-xs font-mono flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className={`mt-2 py-3.5 px-6 rounded-xl text-sm font-semibold tracking-wider uppercase transition flex items-center justify-center gap-2.5 cursor-pointer ${
                isLoading
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                  : "bg-red-600 text-white hover:bg-red-500 shadow-[0_4px_20px_rgba(220,38,38,0.25)]"
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Registrando Consulta...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 stroke-[2.5]" />
                  <span>Agendar Diagnóstico / Cotizar Repuesto</span>
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="success-form"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center py-12 px-4 gap-4"
          >
            <div className="relative">
              <CheckCircle2 className="w-16 h-16 text-emerald-500 animate-pulse" />
              <span className="absolute -top-1 -right-1 bg-red-600 p-1 rounded-full text-white">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="max-w-md space-y-2">
              <h4 className="text-xl font-bold text-white font-sans tracking-tight">¡Consulta Registrada Exitosamente!</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Estimado/a <span className="text-white font-semibold">{name}</span>, su solicitud ha sido enviada a nuestra bahía de servicio técnico.
              </p>
              <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800/80 font-mono text-xs text-left mt-4 text-red-400 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Tipo de Vehículo:</span>
                  <span className="font-semibold">{vehicleType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Prioridad de Atención:</span>
                  <span className="text-emerald-400 font-semibold">Taller Activo</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Respuesta Estimada:</span>
                  <span className="text-white font-semibold">&lt; 1 Hora Hábiles</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed pt-2">
                Un técnico especialista se comunicará a su teléfono <span className="text-slate-300 font-semibold">{phone}</span> o correo <span className="text-slate-300 font-semibold">{email}</span> para coordinar la entrega en taller o agendar su visita.
              </p>
            </div>

            <button
              onClick={handleReset}
              className="mt-6 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-5 py-2.5 rounded-xl font-mono text-xs border border-slate-700 transition cursor-pointer"
            >
              Nueva Consulta / Servicio
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
