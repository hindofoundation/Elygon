import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { TECHNICAL_SERVICES } from "../data/mockData";
import { ScrollReveal } from "./ScrollReveal";
import {
  Flame,
  Hammer,
  Grid,
  Sofa,
  Layers,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

interface TechnicalExecutionProps {
  onRequestQuote: () => void;
}

export const TechnicalExecutionSection: React.FC<TechnicalExecutionProps> = ({
  onRequestQuote,
}) => {
  const { language, t } = useLanguage();

  const getTechIcon = (iconName: string) => {
    switch (iconName) {
      case "Flame":
        return <Flame className="w-5 h-5 text-amber-500" />;
      case "Hammer":
        return <Hammer className="w-5 h-5 text-[#8B1E24]" />;
      case "Grid":
        return <Grid className="w-5 h-5 text-emerald-600" />;
      case "Sofa":
        return <Sofa className="w-5 h-5 text-indigo-600" />;
      case "Layers":
        return <Layers className="w-5 h-5 text-blue-600" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-slate-900 text-white border-b border-slate-800 relative overflow-hidden">
      {/* Background CAD Subtle Grid Accent */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3 py-1 rounded border border-emerald-800 inline-block mb-3">
              In-House Technical Craftsmanship
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {t("techServicesTitle")}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              {t("techServicesSubtitle")}
            </p>
          </div>
        </ScrollReveal>

        {/* 5 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {TECHNICAL_SERVICES.map((tech, index) => {
            const title = language === "fr" ? tech.titleFr : tech.title;
            const subtitle = language === "fr" ? tech.subtitleFr : tech.subtitle;
            const desc = language === "fr" ? tech.descriptionFr : tech.description;
            const capabilities = language === "fr" ? tech.capabilitiesFr : tech.capabilities;

            return (
              <ScrollReveal key={tech.id} delay={index * 0.1}>
                <div className="bg-slate-800/90 rounded-lg border border-slate-700/80 overflow-hidden shadow-md hover:border-emerald-500/60 transition-all flex flex-col justify-between group h-full">
                  <div>
                    {/* Card Image Header */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={tech.image}
                        alt={title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                      <div className="absolute top-4 left-4 bg-slate-900/90 p-2 rounded border border-slate-700 shadow-sm">
                        {getTechIcon(tech.icon)}
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors">
                        {title}
                      </h3>
                      <p className="text-xs font-semibold text-emerald-300 mb-3 line-clamp-1">
                        {subtitle}
                      </p>
                      <p className="text-xs text-slate-300 leading-relaxed mb-4">
                        {desc}
                      </p>

                      {/* Capabilities Bulleted List */}
                      <div className="space-y-2 pt-3 border-t border-slate-700/60">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                          Capabilities & Equipment
                        </p>
                        {capabilities.map((cap, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="leading-tight">{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer CTA */}
                  <div className="p-4 bg-slate-900/80 border-t border-slate-700/60 flex items-center justify-between mt-auto">
                    <span className="text-[11px] text-slate-400 font-mono">
                      ELYGON CERTIFIED
                    </span>
                    <button
                      onClick={onRequestQuote}
                      className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 group-hover:translate-x-1 transition-transform cursor-pointer"
                    >
                      <span>Request Spec</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Global CTA Banner */}
        <ScrollReveal delay={0.2}>
          <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-[#8B1E24]/90 p-6 sm:p-8 rounded-xl border border-emerald-800/80 flex flex-wrap items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1">
              <h4 className="text-lg sm:text-xl font-bold text-white">
                Need Industrial Welding, Custom Fabrication, or Aluminum Installation?
              </h4>
              <p className="text-xs sm:text-sm text-slate-300">
                ELYGON's workshop and mobile technical units deploy anywhere across Guinea.
              </p>
            </div>
            <button
              onClick={onRequestQuote}
              className="bg-[#8B1E24] hover:bg-[#9B1B22] text-white text-xs font-bold px-5 py-3 rounded shadow-md flex items-center gap-2 transition-all shrink-0 cursor-pointer"
            >
              <span>SUBMIT TECHNICAL INQUIRY</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
