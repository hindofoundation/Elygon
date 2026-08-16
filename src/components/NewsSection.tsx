import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { NEWS_ARTICLES } from "../data/mockData";
import { NewsArticle } from "../types";
import { ScrollReveal } from "./ScrollReveal";
import {
  Calendar,
  User,
  ChevronRight,
  X,
  Share2,
} from "lucide-react";

export const NewsSection: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0A3D2E] bg-emerald-50 px-3 py-1 rounded border border-emerald-200 inline-block mb-3">
              Industry & Technical Whitepapers
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t("newsTitle")}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              {t("newsSubtitle")}
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {NEWS_ARTICLES.map((article, index) => {
            const title = language === "fr" ? article.titleFr : article.title;
            const excerpt = language === "fr" ? article.excerptFr : article.excerpt;
            const category = language === "fr" ? article.categoryFr : article.category;

            return (
              <ScrollReveal key={article.id} delay={index * 0.1}>
                <div
                  className="bg-slate-50 rounded-lg border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group h-full"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden bg-slate-900">
                      <img
                        src={article.featuredImage}
                        alt={title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-[#0A3D2E] text-white text-[10px] font-bold px-2.5 py-1 rounded shadow-xs uppercase tracking-wider">
                        {category}
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{article.date}</span>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2 leading-snug group-hover:text-[#0A3D2E] transition-colors">
                        {title}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
                        {excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-white border-t border-slate-200">
                    <button
                      onClick={() => setSelectedArticle(article)}
                      className="text-xs font-bold text-[#0A3D2E] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Read Article</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-fadeIn overflow-y-auto">
          <div className="bg-white rounded-xl border border-slate-300 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl my-8">
            <div className="sticky top-0 z-10 bg-slate-900 text-white p-5 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                {language === "fr" ? selectedArticle.categoryFr : selectedArticle.category}
              </span>
              <button
                onClick={() => setSelectedArticle(null)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <h2 className="text-2xl font-bold text-slate-900 leading-tight">
                {language === "fr" ? selectedArticle.titleFr : selectedArticle.title}
              </h2>

              <div className="flex items-center gap-4 text-xs text-slate-500 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-emerald-700" />
                  <span className="font-semibold text-slate-700">{selectedArticle.author}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>{selectedArticle.date}</span>
                </div>
              </div>

              <div className="h-64 rounded-lg overflow-hidden border border-slate-200 bg-slate-900">
                <img
                  src={selectedArticle.featuredImage}
                  alt={selectedArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="text-sm text-slate-700 leading-relaxed space-y-4">
                <p>
                  {language === "fr"
                    ? selectedArticle.contentFr
                    : selectedArticle.content}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">
                  Share this technical insight:
                </span>
                <button
                  onClick={() => alert("Article link copied to clipboard.")}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
