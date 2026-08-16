import React, { useState, useMemo } from "react";
import { useLanguage } from "../context/LanguageContext";
import { FAQ_ITEMS } from "../data/mockData";
import { ScrollReveal } from "./ScrollReveal";
import { motion, AnimatePresence } from "motion/react";
import {
  HelpCircle,
  ChevronDown,
  Search,
  X,
  Layers,
  Truck,
  Clock,
  FileText,
  Bot,
  Send,
  Sparkles,
  MessageSquare,
} from "lucide-react";

interface FaqSectionProps {
  onRequestQuote?: () => void;
  onOpenAIConsultant?: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  onRequestQuote,
  onOpenAIConsultant,
}) => {
  const { language, t } = useLanguage();

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openIds, setOpenIds] = useState<string[]>(["faq-1"]); // Default open first item

  const categories = useMemo(() => {
    return [
      { id: "all", label: t("faqCategoryAll") },
      { id: "services", label: t("faqCategoryServices") },
      { id: "procurement", label: t("faqCategoryProcurement") },
      { id: "timelines", label: t("faqCategoryTimelines") },
      { id: "pricing", label: t("faqCategoryPricing") },
    ];
  }, [t]);

  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;

      const qText = language === "fr" ? item.questionFr : item.question;
      const aText = language === "fr" ? item.answerFr : item.answer;
      const catText = language === "fr" ? item.categoryLabelFr : item.categoryLabel;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        qText.toLowerCase().includes(q) ||
        aText.toLowerCase().includes(q) ||
        catText.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, language]);

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "services":
        return <Layers className="w-3.5 h-3.5 text-emerald-600" />;
      case "procurement":
        return <Truck className="w-3.5 h-3.5 text-amber-600" />;
      case "timelines":
        return <Clock className="w-3.5 h-3.5 text-blue-600" />;
      case "pricing":
        return <FileText className="w-3.5 h-3.5 text-rose-600" />;
      default:
        return <HelpCircle className="w-3.5 h-3.5 text-slate-600" />;
    }
  };

  return (
    <div className="mt-16 pt-16 border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0A3D2E] bg-emerald-50 px-3 py-1 rounded border border-emerald-200 inline-flex items-center gap-1.5 mb-3">
              <HelpCircle className="w-3.5 h-3.5 text-[#0A3D2E]" />
              <span>Knowledge Base & FAQs</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t("faqSectionTitle")}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              {t("faqSectionSubtitle")}
            </p>
          </div>
        </ScrollReveal>

        {/* Search & Category Filter Controls */}
        <ScrollReveal delay={0.1}>
          <div className="space-y-4 mb-10">
            {/* Search Input Bar */}
            <div className="relative max-w-xl mx-auto">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Search className="w-4 h-4 text-slate-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("faqSearchPlaceholder")}
                className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-300 rounded-lg text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0A3D2E] focus:bg-white transition-all shadow-2xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#0A3D2E] text-white border-[#0A3D2E] shadow-xs"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIds.includes(faq.id);
              const question = language === "fr" ? faq.questionFr : faq.question;
              const answer = language === "fr" ? faq.answerFr : faq.answer;
              const categoryLabel =
                language === "fr" ? faq.categoryLabelFr : faq.categoryLabel;

              return (
                <ScrollReveal key={faq.id} delay={index * 0.04}>
                  <div
                    className={`rounded-xl border transition-all overflow-hidden ${
                      isOpen
                        ? "bg-white border-emerald-600 shadow-md ring-1 ring-emerald-600/20"
                        : "bg-white border-slate-200 hover:border-slate-300 shadow-2xs"
                    }`}
                  >
                    <button
                      onClick={() => toggleAccordion(faq.id)}
                      className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer select-none"
                      aria-expanded={isOpen}
                    >
                      <div className="space-y-2 pr-2">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200 uppercase tracking-wider">
                            {getCategoryIcon(faq.category)}
                            <span>{categoryLabel}</span>
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                          {question}
                        </h3>
                      </div>

                      <div
                        className={`p-2 rounded-full border transition-transform duration-300 shrink-0 mt-0.5 ${
                          isOpen
                            ? "bg-[#0A3D2E] text-white border-[#0A3D2E] rotate-180"
                            : "bg-slate-50 text-slate-500 border-slate-200"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: "easeInOut" }}
                        >
                          <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed space-y-3 bg-slate-50/50">
                            <p>{answer}</p>

                            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#0A3D2E]">
                              {faq.category === "pricing" && onRequestQuote && (
                                <button
                                  onClick={onRequestQuote}
                                  className="inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                                >
                                  <Send className="w-3.5 h-3.5 text-emerald-700" />
                                  <span>Submit details for a proposal</span>
                                </button>
                              )}

                              {onOpenAIConsultant && (
                                <button
                                  onClick={onOpenAIConsultant}
                                  className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#0A3D2E] hover:underline cursor-pointer"
                                >
                                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                                  <span>Ask AI Consultant for details</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollReveal>
              );
            })
          ) : (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-10 text-center space-y-3">
              <HelpCircle className="w-10 h-10 text-slate-400 mx-auto" />
              <p className="text-sm font-bold text-slate-800">
                {t("faqNoResults")}
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="text-xs font-bold text-[#0A3D2E] underline cursor-pointer"
              >
                Reset Search & Filters
              </button>
            </div>
          )}
        </div>

        {/* Bottom Help Banner */}
        <ScrollReveal delay={0.2}>
          <div className="mt-12 bg-slate-900 text-white rounded-xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                <MessageSquare className="w-4 h-4" />
                <span>Custom Engineering Advice</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                {t("faqStillHaveQuestions")}
              </h3>
              <p className="text-xs text-slate-300 max-w-xl">
                {t("faqContactSupportText")}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 shrink-0">
              {onOpenAIConsultant && (
                <button
                  onClick={onOpenAIConsultant}
                  className="bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-800 px-4 py-2.5 rounded-lg text-xs font-bold shadow flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Bot className="w-4 h-4 text-emerald-400" />
                  <span>{t("faqAskAIConsultant")}</span>
                </button>
              )}

              {onRequestQuote && (
                <button
                  onClick={onRequestQuote}
                  className="bg-[#8B1E24] hover:bg-[#9B1B22] text-white px-4 py-2.5 rounded-lg text-xs font-bold shadow flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-rose-200" />
                  <span>{t("faqRequestQuoteCTA")}</span>
                </button>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};
