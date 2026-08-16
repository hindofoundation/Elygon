import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { ChevronRight, Shield, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onRequestQuote: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onRequestQuote, onExploreServices }) => {
  const { t } = useLanguage();

  return (
    <section className="relative bg-slate-900 text-white overflow-hidden border-b border-emerald-950">
      {/* Background Architectural Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=80"
          alt="ELYGON Architectural & Construction Engineering Project"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-30"
        />
        {/* CAD Blueprint Grid Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-900/70" />
        <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#0f766e_1px,transparent_1px),linear-gradient(to_bottom,#0f766e_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32">
        <div className="max-w-3xl space-y-6">
          {/* Subtle Tag/Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-900/80 border border-emerald-600/50 rounded text-emerald-300 text-xs font-semibold tracking-wider uppercase"
          >
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>Integrated Architectural & Engineering Consultancy</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight"
          >
            BUILDING IDEAS. <br />
            <span className="text-emerald-400">ENGINEERING SOLUTIONS.</span> <br />
            DELIVERING EXCELLENCE.
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl"
          >
            {t("heroSubtext")}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="pt-4 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={onRequestQuote}
              className="bg-[#8B1E24] hover:bg-[#9B1B22] text-white text-sm font-bold px-6 py-3.5 rounded shadow-lg hover:shadow-xl transition-all flex items-center gap-2 transform active:scale-95 cursor-pointer"
            >
              <span>{t("heroCTAQuote")}</span>
              <ChevronRight className="w-4 h-4 text-rose-200" />
            </button>

            <button
              onClick={onExploreServices}
              className="bg-slate-800/90 hover:bg-slate-700 text-white text-sm font-bold px-6 py-3.5 rounded border border-slate-600/80 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>{t("heroCTAServices")}</span>
              <ArrowRight className="w-4 h-4 text-emerald-400" />
            </button>
          </motion.div>

          {/* Trust Statement Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="pt-8 border-t border-slate-800/80 mt-8 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs font-semibold text-slate-300"
          >
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{t("heroTrustBar")}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Geometric Decorative Accent Ribbon */}
      <div className="h-2 bg-gradient-to-r from-[#0A3D2E] via-emerald-600 to-[#8B1E24]" />
    </section>
  );
};
