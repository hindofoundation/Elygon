import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { PROCESS_STEPS } from "../data/mockData";
import { ScrollReveal } from "./ScrollReveal";
import {
  MessageSquare,
  Compass,
  PenTool,
  Truck,
  HardHat,
  CheckCircle,
  ShieldCheck,
} from "lucide-react";

export const ProjectProcessSection: React.FC = () => {
  const { language, t } = useLanguage();
  const [activeStep, setActiveStep] = useState<string>("01");

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case "MessageSquare":
        return <MessageSquare className="w-5 h-5" />;
      case "Compass":
        return <Compass className="w-5 h-5" />;
      case "PenTool":
        return <PenTool className="w-5 h-5" />;
      case "Truck":
        return <Truck className="w-5 h-5" />;
      case "HardHat":
        return <HardHat className="w-5 h-5" />;
      case "CheckCircle":
        return <CheckCircle className="w-5 h-5" />;
      default:
        return <ShieldCheck className="w-5 h-5" />;
    }
  };

  const selectedStepData =
    PROCESS_STEPS.find((s) => s.stepNumber === activeStep) || PROCESS_STEPS[0];

  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0A3D2E] bg-emerald-100/80 px-3 py-1 rounded border border-emerald-200 inline-block mb-3">
              Quality Control & Lifecycle Management
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t("processTitle")}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              {t("processSubtitle")}
            </p>
          </div>
        </ScrollReveal>

        {/* 6 Step Interactive Tabs */}
        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
            {PROCESS_STEPS.map((step) => {
              const isSelected = activeStep === step.stepNumber;
              const title = language === "fr" ? step.titleFr : step.title;

              return (
                <button
                  key={step.stepNumber}
                  onClick={() => setActiveStep(step.stepNumber)}
                  className={`p-4 rounded-lg text-left transition-all border flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? "bg-[#0A3D2E] text-white border-[#0A3D2E] shadow-md scale-102"
                      : "bg-white text-slate-800 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`font-mono text-xs font-extrabold px-2 py-0.5 rounded ${
                        isSelected
                          ? "bg-emerald-800 text-emerald-200"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      STEP {step.stepNumber}
                    </span>
                    <div
                      className={`${
                        isSelected ? "text-emerald-300" : "text-slate-500"
                      }`}
                    >
                      {getStepIcon(step.icon)}
                    </div>
                  </div>
                  <span className="text-xs font-bold leading-tight">
                    {title}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Selected Step Detail Panel */}
        <ScrollReveal delay={0.2}>
          <div className="bg-white rounded-xl border border-slate-300 shadow-md p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-[#0A3D2E] text-xs font-bold rounded border border-emerald-200">
                <span className="font-mono">PHASE {selectedStepData.stepNumber}</span>
                <span>•</span>
                <span>ELYGON ENGINE PROTOCOL</span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                {language === "fr" ? selectedStepData.titleFr : selectedStepData.title}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                {language === "fr" ? selectedStepData.summaryFr : selectedStepData.summary}
              </p>
            </div>

            <div className="lg:col-span-7 bg-slate-900 text-white p-6 rounded-lg border border-slate-800 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 pb-2 border-b border-slate-800">
                Key Engineering Deliverables & Quality Controls
              </h4>

              <div className="space-y-3">
                {(language === "fr"
                  ? selectedStepData.detailsFr
                  : selectedStepData.details
                ).map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-emerald-950 text-emerald-400 font-mono text-[10px] font-bold flex items-center justify-center shrink-0 border border-emerald-800 mt-0.5">
                      {idx + 1}
                    </div>
                    <span className="leading-relaxed">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
