import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { CORE_VALUES, STATS } from "../data/mockData";
import { ScrollReveal } from "./ScrollReveal";
import { FaqSection } from "./FaqSection";
import {
  Target,
  Eye,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

interface AboutUsSectionProps {
  onRequestQuote?: () => void;
  onOpenAIConsultant?: () => void;
}

export const AboutUsSection: React.FC<AboutUsSectionProps> = ({
  onRequestQuote,
  onOpenAIConsultant,
}) => {
  const { language, t } = useLanguage();

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0A3D2E] bg-emerald-50 px-3 py-1 rounded border border-emerald-200 inline-block mb-3">
              Corporate Profile & Values
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t("aboutTitle")}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              {t("brandSubtitle")}
            </p>
          </div>
        </ScrollReveal>

        {/* Company Overview & "Everything Under One Roof" Philosophy */}
        <ScrollReveal delay={0.1}>
          <div className="bg-slate-900 text-white rounded-xl border border-slate-800 p-6 sm:p-10 mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3 py-1 rounded border border-emerald-800 inline-block">
                Single-Source Coordination
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {t("aboutPhilosophyTitle")}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                {t("aboutPhilosophyText")}
              </p>
              <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold text-emerald-300">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Zero Contractor Friction</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Strict Quality Standards</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Transparent Budgeting</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-64 lg:h-80 rounded-lg overflow-hidden border border-slate-700 bg-slate-950">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="ELYGON Architectural Design & Engineering Office"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 p-3 rounded border border-slate-800 text-xs">
                <span className="font-bold text-emerald-300 block">ELYGON Headquarters</span>
                <span className="text-slate-400 text-[11px]">Kaloum, Conakry, Republic of Guinea</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <ScrollReveal delay={0.05}>
            <div className="bg-slate-50 p-6 sm:p-8 rounded-lg border border-slate-200 shadow-xs h-full">
              <div className="w-12 h-12 bg-emerald-100 text-[#0A3D2E] rounded flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-[#0A3D2E]" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {t("missionTitle")}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t("missionText")}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="bg-slate-50 p-6 sm:p-8 rounded-lg border border-slate-200 shadow-xs h-full">
              <div className="w-12 h-12 bg-emerald-100 text-[#0A3D2E] rounded flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-[#0A3D2E]" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {t("visionTitle")}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t("visionText")}
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* 8 Core Values */}
        <div className="mb-16">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h3 className="text-2xl font-bold text-slate-900">
                {t("coreValuesTitle")}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Guiding every engineering drawing, material selection, and site pour.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_VALUES.map((cv, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.05}>
                <div
                  className="bg-white p-5 rounded border border-slate-200 shadow-2xs hover:border-emerald-600/50 transition-colors h-full"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-4 h-4 text-[#0A3D2E]" />
                    <h4 className="text-sm font-bold text-slate-900">
                      {language === "fr" ? cv.nameFr : cv.name}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {language === "fr" ? cv.descFr : cv.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Company Statistics Section */}
        <ScrollReveal delay={0.1}>
          <div className="bg-[#0A3D2E] text-white rounded-xl p-8 sm:p-10 border border-emerald-900 shadow-lg">
            <div className="text-center mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-white uppercase tracking-wider">
                {t("statsTitle")}
              </h3>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {STATS.map((stat, idx) => (
                <div key={idx} className="p-4 bg-emerald-950/60 rounded border border-emerald-800/80">
                  <p className="text-3xl sm:text-4xl font-extrabold text-emerald-300 font-mono mb-1">
                    {stat.value}
                  </p>
                  <p className="text-xs font-bold text-white mb-0.5 uppercase tracking-wider">
                    {language === "fr" ? stat.labelFr : stat.label}
                  </p>
                  <p className="text-[11px] text-emerald-200/80">
                    {language === "fr" ? stat.subtextFr : stat.subtext}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Frequently Asked Questions Accordion Section */}
        <FaqSection
          onRequestQuote={onRequestQuote}
          onOpenAIConsultant={onOpenAIConsultant}
        />
      </div>
    </section>
  );
};
