import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { VALUE_PROPOSITIONS } from "../data/mockData";
import { ScrollReveal } from "./ScrollReveal";
import {
  Layers,
  Compass,
  ShieldCheck,
  Truck,
  Wrench,
  UserCheck,
} from "lucide-react";

export const ValueProps: React.FC = () => {
  const { language, t } = useLanguage();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Layers":
        return <Layers className="w-6 h-6 text-[#0A3D2E] group-hover:text-white transition-colors" />;
      case "Compass":
        return <Compass className="w-6 h-6 text-[#0A3D2E] group-hover:text-white transition-colors" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-[#0A3D2E] group-hover:text-white transition-colors" />;
      case "Truck":
        return <Truck className="w-6 h-6 text-[#0A3D2E] group-hover:text-white transition-colors" />;
      case "Wrench":
        return <Wrench className="w-6 h-6 text-[#0A3D2E] group-hover:text-white transition-colors" />;
      case "UserCheck":
        return <UserCheck className="w-6 h-6 text-[#0A3D2E] group-hover:text-white transition-colors" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#0A3D2E] group-hover:text-white transition-colors" />;
    }
  };

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8B1E24] bg-rose-50 px-3 py-1 rounded border border-rose-200/60 inline-block mb-3">
              Integrated Excellence
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t("whyChooseTitle")}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 font-normal">
              {t("whyChooseSubtitle")}
            </p>
          </div>
        </ScrollReveal>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {VALUE_PROPOSITIONS.map((vp, index) => {
            const title = language === "fr" ? vp.titleFr : vp.title;
            const desc = language === "fr" ? vp.descFr : vp.desc;

            return (
              <ScrollReveal key={vp.id} delay={index * 0.1} direction="up">
                <div className="bg-white p-6 sm:p-8 rounded-lg border border-slate-200 shadow-xs hover:shadow-md hover:border-emerald-700/40 transition-all group h-full">
                  <div className="w-12 h-12 bg-emerald-50 rounded flex items-center justify-center mb-5 group-hover:bg-[#0A3D2E] transition-colors border border-emerald-100">
                    {getIcon(vp.icon)}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#0A3D2E] transition-colors">
                    {title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
