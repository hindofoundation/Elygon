import React from "react";
import { useLanguage } from "../context/LanguageContext";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  ChevronRight,
  Globe,
  SlidersHorizontal,
} from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenAdminCMS: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenAdminCMS }) => {
  const { language, t } = useLanguage();

  const handleLink = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#052B20] text-slate-300 border-t border-emerald-950 text-xs">
      {/* Upper Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
        {/* Column 1: Brand & Philosophy */}
        <div className="lg:col-span-4 space-y-4">
          <div
            onClick={() => handleLink("home")}
            className="flex items-center gap-3 cursor-pointer group inline-flex"
          >
            <div className="w-10 h-10 bg-emerald-900 rounded flex items-center justify-center text-white border border-emerald-700">
              <span className="font-mono font-bold text-lg text-emerald-300">E</span>
            </div>
            <div>
              <span className="font-extrabold text-2xl tracking-tight text-white block">
                ELYGON
              </span>
              <span className="text-[10px] text-emerald-300 font-semibold uppercase tracking-wider block">
                Engineering Consultancy
              </span>
            </div>
          </div>

          <p className="text-slate-300 text-xs leading-relaxed max-w-sm">
            {t("brandSubtitle")} — Supporting corporate, public, and private clients from initial planning through procurement, technical execution, and project completion.
          </p>

          <div className="pt-2 flex items-center gap-2 text-emerald-400 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{t("footerQualityStatement")}</span>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-emerald-900/80 pb-2">
            Navigation
          </h4>
          <ul className="space-y-2">
            {[
              { id: "home", label: t("navHome") },
              { id: "about", label: t("navAbout") },
              { id: "services", label: t("navServices") },
              { id: "projects", label: t("navProjects") },
              { id: "procurement", label: t("navProcurement") },
              { id: "process", label: t("navProcess") },
              { id: "news", label: t("navNews") },
              { id: "contact", label: t("navContact") },
            ].map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleLink(link.id)}
                  className="hover:text-emerald-300 transition-colors flex items-center gap-1"
                >
                  <ChevronRight className="w-3 h-3 text-emerald-600" />
                  <span>{link.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Core Engineering Capabilities */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-emerald-900/80 pb-2">
            Core Capabilities
          </h4>
          <ul className="space-y-2 text-slate-300">
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Architectural & Building Design</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Structural Engineering Consultancy</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Urban Planning & Land Surveying</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Landscaping & Interior Design</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Local & International Procurement</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Industrial Welding & Fabrication</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Aluminum Windows & Doors</span>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact & Office */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-emerald-900/80 pb-2">
            Conakry Headquarters
          </h4>
          <div className="space-y-2.5 text-slate-300">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{t("officeAddressVal")}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>+224 620 11 22 33</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>contact@elygon.gn</span>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{t("workingHours")}</span>
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={onOpenAdminCMS}
              className="inline-flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-white bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800 transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              <span>Staff / CMS Admin Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="bg-slate-950 text-slate-500 py-4 px-4 sm:px-6 border-t border-slate-900">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-[11px]">
          <p>© 2026 ELYGON. {t("copyrightText")}</p>
          <div className="flex items-center gap-4 text-slate-400">
            <button onClick={() => handleLink("about")} className="hover:underline">
              Privacy & Quality Policy
            </button>
            <span>•</span>
            <button onClick={() => handleLink("contact")} className="hover:underline">
              Terms of Engagement
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
