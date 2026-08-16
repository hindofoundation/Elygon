import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { PROJECTS } from "../data/mockData";
import { Project } from "../types";
import { ScrollReveal } from "./ScrollReveal";
import {
  Search,
  MapPin,
  Calendar,
  Building,
  CheckCircle2,
  X,
  ChevronRight,
  ArrowRightLeft,
  Sparkles,
} from "lucide-react";

interface ProjectsPortfolioProps {
  onRequestQuote: () => void;
}

export const ProjectsPortfolio: React.FC<ProjectsPortfolioProps> = ({
  onRequestQuote,
}) => {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [beforeAfterMode, setBeforeAfterMode] = useState<boolean>(false);

  const categories = [
    "All",
    "Architecture",
    "Engineering",
    "Urban Planning",
    "Surveying",
    "Renovation",
    "Landscaping",
    "Interior Design",
    "Procurement",
    "Metal Fabrication",
    "Aluminum",
    "Interior Fittings",
  ];

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory =
      selectedCategory === "All" || project.category === selectedCategory;

    const query = searchQuery.toLowerCase();
    const title = language === "fr" ? project.titleFr : project.title;
    const desc = language === "fr" ? project.descriptionFr : project.description;

    const matchesSearch =
      title.toLowerCase().includes(query) ||
      desc.toLowerCase().includes(query) ||
      project.location.toLowerCase().includes(query) ||
      project.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0A3D2E] bg-emerald-100/80 px-3 py-1 rounded border border-emerald-200 inline-block mb-3">
              Track Record & Case Studies
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t("projectsTitle")}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              {t("projectsSubtitle")}
            </p>
          </div>
        </ScrollReveal>

        {/* Search Bar & Category Filter Pills */}
        <ScrollReveal delay={0.1}>
          <div className="mb-10 space-y-4">
            <div className="relative max-w-xl mx-auto">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:border-transparent shadow-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* 11 Filter Categories Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start sm:justify-center">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-full whitespace-nowrap transition-all border cursor-pointer ${
                      isSelected
                        ? "bg-[#0A3D2E] text-white border-[#0A3D2E] shadow-sm"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {cat === "All" ? t("filterAll") : cat}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Projects Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg border border-slate-200 p-8">
            <p className="text-sm font-semibold text-slate-600 mb-2">
              No projects match your current search criteria.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="text-xs font-bold text-[#0A3D2E] hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProjects.map((proj, index) => {
              const title = language === "fr" ? proj.titleFr : proj.title;
              const desc = language === "fr" ? proj.descriptionFr : proj.description;
              const services =
                language === "fr" ? proj.servicesProvidedFr : proj.servicesProvided;

              return (
                <ScrollReveal key={proj.id} delay={index * 0.08}>
                  <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-emerald-700/40 transition-all flex flex-col justify-between group h-full">
                    <div>
                      {/* Hero Thumbnail */}
                      <div className="relative h-52 overflow-hidden bg-slate-900">
                        <img
                          src={proj.heroImage}
                          alt={title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                        <div className="absolute top-3 left-3 bg-[#0A3D2E] text-white text-[10px] font-bold px-2.5 py-1 rounded shadow-xs uppercase tracking-wider">
                          {language === "fr" ? proj.categoryFr : proj.category}
                        </div>
                        {proj.featured && (
                          <div className="absolute top-3 right-3 bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded shadow-xs flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            <span>FEATURED</span>
                          </div>
                        )}
                      </div>

                      {/* Card Information */}
                      <div className="p-5 sm:p-6">
                        <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug group-hover:text-[#0A3D2E] transition-colors">
                          {title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-500 mb-3">
                          <div className="flex items-center gap-1 text-emerald-800">
                            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{proj.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            <span>{proj.completionDate}</span>
                          </div>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">
                          {desc}
                        </p>

                        {/* Services Provided Badges */}
                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                          {services.slice(0, 3).map((srv, idx) => (
                            <span
                              key={idx}
                              className="bg-slate-100 text-slate-700 text-[10px] font-semibold px-2 py-0.5 rounded border border-slate-200"
                            >
                              {srv}
                            </span>
                          ))}
                          {services.length > 3 && (
                            <span className="text-[10px] text-slate-400 font-semibold py-0.5">
                              +{services.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="p-4 bg-slate-50 border-t border-slate-200 mt-auto">
                      <button
                        onClick={() => {
                          setSelectedProject(proj);
                          setBeforeAfterMode(false);
                        }}
                        className="w-full bg-white hover:bg-emerald-50 text-[#0A3D2E] border border-emerald-800/30 hover:border-emerald-800 text-xs font-bold py-2 px-3 rounded text-center transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                      >
                        <span>{t("viewProjectDetails")}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#0A3D2E]" />
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>

      {/* Detailed Case Study Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-fadeIn overflow-y-auto">
          <div className="bg-white rounded-xl border border-slate-300 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl my-8">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-slate-900 text-white p-5 border-b border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800 inline-block mb-1">
                  ELYGON CASE STUDY • {selectedProject.category}
                </span>
                <h3 className="text-xl font-bold leading-tight text-white">
                  {language === "fr" ? selectedProject.titleFr : selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                aria-label="Close Case Study Modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Meta Stats Bar */}
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 font-semibold block uppercase text-[10px]">Location</span>
                  <span className="font-bold text-slate-900 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    {selectedProject.location}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold block uppercase text-[10px]">Completion Date</span>
                  <span className="font-bold text-slate-900 flex items-center gap-1 mt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-600" />
                    {selectedProject.completionDate}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold block uppercase text-[10px]">Client / Sponsor</span>
                  <span className="font-bold text-slate-900 flex items-center gap-1 mt-0.5">
                    <Building className="w-3.5 h-3.5 text-slate-600" />
                    {selectedProject.client || "Private Corporate Client"}
                  </span>
                </div>
              </div>

              {/* Before/After Toggle or Hero Image */}
              {selectedProject.beforeImage && selectedProject.afterImage ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-900">
                      Visual Project Transformation
                    </h4>
                    <button
                      onClick={() => setBeforeAfterMode(!beforeAfterMode)}
                      className="bg-emerald-50 hover:bg-emerald-100 text-[#0A3D2E] text-xs font-bold px-3 py-1.5 rounded border border-emerald-300 flex items-center gap-1.5 transition-colors"
                    >
                      <ArrowRightLeft className="w-3.5 h-3.5 text-[#0A3D2E]" />
                      <span>
                        {beforeAfterMode
                          ? "Show Final View"
                          : t("beforeAfterToggle")}
                      </span>
                    </button>
                  </div>

                  <div className="relative rounded-lg overflow-hidden border border-slate-300 h-80 bg-slate-900">
                    <img
                      src={
                        beforeAfterMode
                          ? selectedProject.beforeImage
                          : selectedProject.heroImage
                      }
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute top-4 left-4 font-mono font-bold text-xs px-3 py-1 rounded shadow text-white bg-slate-950/80 uppercase border border-slate-700">
                      {beforeAfterMode ? t("beforeLabel") : t("afterLabel")}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg overflow-hidden border border-slate-300 h-80 bg-slate-900">
                  <img
                    src={selectedProject.heroImage}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              )}

              {/* Project Description */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
                  Project Overview
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {language === "fr"
                    ? selectedProject.descriptionFr
                    : selectedProject.description}
                </p>
              </div>

              {/* Services Provided */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
                  Services Provided
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(language === "fr"
                    ? selectedProject.servicesProvidedFr
                    : selectedProject.servicesProvided
                  ).map((srv, idx) => (
                    <span
                      key={idx}
                      className="bg-emerald-50 text-[#0A3D2E] text-xs font-bold px-3 py-1 rounded border border-emerald-200 flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{srv}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Technical Challenges, Solution & Outcome Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                <div className="bg-rose-50/70 p-4 rounded border border-rose-200">
                  <h5 className="text-xs font-bold text-[#8B1E24] uppercase mb-1">
                    {t("challengesLabel")}
                  </h5>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {language === "fr"
                      ? selectedProject.challengesFr
                      : selectedProject.challenges}
                  </p>
                </div>

                <div className="bg-emerald-50/70 p-4 rounded border border-emerald-200">
                  <h5 className="text-xs font-bold text-[#0A3D2E] uppercase mb-1">
                    {t("solutionLabel")}
                  </h5>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {language === "fr"
                      ? selectedProject.solutionFr
                      : selectedProject.solution}
                  </p>
                </div>

                <div className="bg-slate-100 p-4 rounded border border-slate-300">
                  <h5 className="text-xs font-bold text-slate-900 uppercase mb-1">
                    {t("outcomeLabel")}
                  </h5>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {language === "fr"
                      ? selectedProject.outcomeFr
                      : selectedProject.outcome}
                  </p>
                </div>
              </div>

              {/* Photo Gallery Grid */}
              {selectedProject.gallery && selectedProject.gallery.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                    {t("galleryLabel")}
                  </h4>
                  <div className="grid grid-cols-3 gap-3">
                    {selectedProject.gallery.map((imgUrl, idx) => (
                      <div
                        key={idx}
                        className="h-28 rounded overflow-hidden border border-slate-200 bg-slate-900"
                      >
                        <img
                          src={imgUrl}
                          alt={`Gallery photo ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Modal Footer CTA */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Have a similar architectural or engineering project in mind?
                </p>
                <button
                  onClick={() => {
                    setSelectedProject(null);
                    onRequestQuote();
                  }}
                  className="bg-[#8B1E24] hover:bg-[#9B1B22] text-white text-xs font-bold px-5 py-2.5 rounded shadow flex items-center gap-2"
                >
                  <span>REQUEST SIMILAR QUOTE</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
