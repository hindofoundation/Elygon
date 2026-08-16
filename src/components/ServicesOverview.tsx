import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { SERVICE_CATEGORIES } from "../data/mockData";
import { ScrollReveal } from "./ScrollReveal";
import {
  Building2,
  Map,
  Compass,
  Trees,
  Palette,
  Truck,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

interface ServicesOverviewProps {
  onRequestQuote: () => void;
  onDiscussMaterials: () => void;
}

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({
  onRequestQuote,
  onDiscussMaterials,
}) => {
  const { language, t } = useLanguage();
  const [selectedCatId, setSelectedCatId] = useState<string>("cat-arch");

  const selectedCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === selectedCatId) || SERVICE_CATEGORIES[0];

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Building2":
        return <Building2 className="w-5 h-5 text-emerald-800" />;
      case "Map":
        return <Map className="w-5 h-5 text-emerald-800" />;
      case "Compass":
        return <Compass className="w-5 h-5 text-emerald-800" />;
      case "Trees":
        return <Trees className="w-5 h-5 text-emerald-800" />;
      case "Palette":
        return <Palette className="w-5 h-5 text-emerald-800" />;
      case "Truck":
        return <Truck className="w-5 h-5 text-emerald-800" />;
      default:
        return <Building2 className="w-5 h-5 text-emerald-800" />;
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0A3D2E] bg-emerald-50 px-3 py-1 rounded border border-emerald-200 inline-block mb-3">
              Full Construction Lifecycle
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t("servicesTitle")}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              {t("servicesSubtitle")}
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive Services Tab Bar */}
        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
            {SERVICE_CATEGORIES.map((cat) => {
              const isSelected = cat.id === selectedCatId;
              const title = language === "fr" ? cat.titleFr : cat.title;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCatId(cat.id)}
                  className={`p-3.5 rounded-lg text-left transition-all border flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? "bg-[#0A3D2E] text-white border-[#0A3D2E] shadow-md"
                      : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                        isSelected ? "bg-emerald-800 text-emerald-200" : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      CAT {cat.code}
                    </span>
                    <div
                      className={`p-1.5 rounded ${
                        isSelected ? "bg-emerald-900 text-emerald-300" : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {getCategoryIcon(cat.iconName)}
                    </div>
                  </div>
                  <span className="text-xs font-bold leading-snug line-clamp-2">
                    {title}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Selected Category Detail Card */}
        <ScrollReveal delay={0.2}>
          <div className="bg-slate-900 text-white rounded-xl border border-slate-800 overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12">
            {/* Category Image & Overlay */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full">
              <img
                src={selectedCategory.image}
                alt={selectedCategory.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="font-mono text-xs font-bold px-2.5 py-1 bg-emerald-900 text-emerald-300 rounded border border-emerald-700 mb-2 inline-block">
                  CATEGORY {selectedCategory.code}
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {language === "fr" ? selectedCategory.titleFr : selectedCategory.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {language === "fr" ? selectedCategory.shortDescFr : selectedCategory.shortDesc}
                </p>
              </div>
            </div>

            {/* Items & Capabilities Breakdown */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-4 pb-2 border-b border-slate-800">
                  Scope of Services & Technical Capabilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {selectedCategory.items.map((item, idx) => {
                    const name = language === "fr" ? item.nameFr : item.name;
                    const desc = language === "fr" ? item.descFr : item.desc;

                    return (
                      <div
                        key={idx}
                        className="bg-slate-800/80 p-3.5 rounded border border-slate-700/70 hover:border-emerald-500/50 transition-colors"
                      >
                        <div className="flex items-start gap-2 mb-1">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <h5 className="text-xs font-bold text-white leading-snug">
                            {name}
                          </h5>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed pl-6">
                          {desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* CTAs */}
              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Need customized specifications or site evaluation?
                </p>
                <div className="flex items-center gap-3">
                  {selectedCategory.code === "F" ? (
                    <button
                      onClick={onDiscussMaterials}
                      className="bg-[#8B1E24] hover:bg-[#9B1B22] text-white text-xs font-bold px-4 py-2.5 rounded shadow flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <span>{t("discussMaterialsCTA")}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={onRequestQuote}
                      className="bg-[#8B1E24] hover:bg-[#9B1B22] text-white text-xs font-bold px-4 py-2.5 rounded shadow flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <span>{t("navRequestQuote")}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
