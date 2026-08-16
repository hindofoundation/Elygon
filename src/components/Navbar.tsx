import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Globe,
  Menu,
  X,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onRequestQuote: () => void;
  onOpenAIConsultant: () => void;
  onOpenAdminCMS: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onRequestQuote,
  onOpenAIConsultant,
  onOpenAdminCMS,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", labelKey: "navHome" as const },
    { id: "about", labelKey: "navAbout" as const },
    { id: "services", labelKey: "navServices" as const },
    { id: "projects", labelKey: "navProjects" as const },
    { id: "procurement", labelKey: "navProcurement" as const },
    { id: "process", labelKey: "navProcess" as const },
    { id: "news", labelKey: "navNews" as const },
    { id: "contact", labelKey: "navContact" as const },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-md border-b border-slate-200">
      {/* Top Corporate Bar */}
      <div className="bg-[#052B20] text-slate-200 text-xs py-2 px-4 sm:px-6 border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="tel:+224620112233"
              className="flex items-center gap-1.5 hover:text-emerald-300 transition-colors"
              title="Call ELYGON Headquarters"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>+224 620 11 22 33</span>
            </a>
            <a
              href="mailto:contact@elygon.gn"
              className="hidden sm:flex items-center gap-1.5 hover:text-emerald-300 transition-colors"
              title="Send Email to ELYGON"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>contact@elygon.gn</span>
            </a>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>Kaloum, Conakry, Guinea</span>
            </div>
            <div className="hidden xl:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t("workingHours")}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <div className="flex items-center bg-[#0B3D2E] rounded border border-emerald-800/60 p-0.5">
              <button
                onClick={() => setLanguage("en")}
                className={`px-2 py-0.5 text-xs font-semibold rounded ${
                  language === "en"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage("fr")}
                className={`px-2 py-0.5 text-xs font-semibold rounded ${
                  language === "fr"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                FR
              </button>
            </div>

            {/* AI Assistant Trigger */}
            <button
              onClick={onOpenAIConsultant}
              className="flex items-center gap-1 bg-emerald-800/80 hover:bg-emerald-700 text-emerald-100 px-2.5 py-1 rounded text-xs font-medium border border-emerald-600/50 transition-all"
              title="Ask ELYGON AI Consultant"
            >
              <Sparkles className="w-3 h-3 text-emerald-300" />
              <span className="hidden sm:inline">AI Consultant</span>
            </button>

            {/* Admin CMS Trigger */}
            <button
              onClick={onOpenAdminCMS}
              className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-2 py-1 rounded text-xs transition-colors"
              title="Open ELYGON Admin Portal"
            >
              <SlidersHorizontal className="w-3 h-3 text-slate-400" />
              <span className="hidden md:inline">Admin Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 bg-[#0A3D2E] rounded flex items-center justify-center text-white shadow-md group-hover:bg-[#0D4E3B] transition-colors relative overflow-hidden border border-emerald-700">
            {/* Geometric CAD Architectural Emblem */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:6px_6px]" />
            <div className="relative font-mono font-bold text-lg tracking-tighter text-emerald-300 flex items-center justify-center">
              E
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-extrabold text-2xl tracking-tight text-[#0A3D2E]">
                ELYGON
              </span>
              <span className="hidden sm:inline text-xs font-semibold px-1.5 py-0.5 bg-emerald-100 text-[#0A3D2E] rounded uppercase tracking-wider">
                Consultancy
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-slate-600 font-medium tracking-tight line-clamp-1">
              {t("brandSubtitle")}
            </p>
          </div>
        </div>

        {/* Desktop Horizontal Navigation Links */}
        <nav className="hidden xl:flex items-center space-x-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 text-xs font-bold tracking-wider transition-all rounded ${
                  isActive
                    ? "text-[#0A3D2E] bg-emerald-50/90 border-b-2 border-[#0A3D2E]"
                    : "text-slate-700 hover:text-[#0A3D2E] hover:bg-slate-100/80"
                }`}
              >
                {t(item.labelKey)}
              </button>
            );
          })}
        </nav>

        {/* Action CTAs & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onRequestQuote}
            className="hidden sm:inline-flex items-center gap-2 bg-[#8B1E24] hover:bg-[#9B1B22] text-white text-xs font-bold px-4 py-2.5 rounded shadow-sm hover:shadow transition-all transform active:scale-95"
          >
            <span>{t("navRequestQuote")}</span>
            <ChevronRight className="w-4 h-4 text-rose-200" />
          </button>

          {/* Hamburger Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-slate-800 hover:bg-slate-100 rounded focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-slate-800" />
            ) : (
              <Menu className="w-6 h-6 text-slate-800" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Navigation Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-slate-900 text-white border-t border-slate-800 px-4 py-5 shadow-xl animate-fadeIn">
          <div className="space-y-1 mb-6">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded text-sm font-bold tracking-wider flex items-center justify-between transition-colors ${
                    isActive
                      ? "bg-[#0A3D2E] text-emerald-300 border-l-4 border-emerald-400"
                      : "text-slate-200 hover:bg-slate-800"
                  }`}
                >
                  <span>{t(item.labelKey)}</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestQuote();
              }}
              className="w-full bg-[#8B1E24] hover:bg-[#9B1B22] text-white font-bold py-3 px-4 rounded text-center text-sm shadow flex items-center justify-center gap-2"
            >
              <span>{t("navRequestQuote")}</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAIConsultant();
              }}
              className="w-full bg-[#0A3D2E] hover:bg-emerald-900 text-emerald-200 font-bold py-2.5 px-4 rounded text-center text-xs border border-emerald-700/60 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-emerald-300" />
              <span>ELYGON AI Engineering Assistant</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
