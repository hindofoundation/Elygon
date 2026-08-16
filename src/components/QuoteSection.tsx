import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { QuoteFormData } from "../types";
import { ScrollReveal } from "./ScrollReveal";
import {
  Send,
  FileText,
  CheckCircle2,
  Building,
  Download,
  ShieldCheck,
  UploadCloud,
} from "lucide-react";

interface QuoteSectionProps {
  onSubmitQuote: (data: QuoteFormData) => void;
}

export const QuoteSection: React.FC<QuoteSectionProps> = ({ onSubmitQuote }) => {
  const { language, t } = useLanguage();

  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: "",
    company: "",
    phone: "",
    email: "",
    whatsApp: "",
    projectType: "Commercial",
    requiredServices: ["Architectural Design", "Structural Engineering"],
    location: "Conakry, Guinea",
    budgetRange: "$100,000 - $250,000",
    timeline: "3 - 6 Months",
    preferredStartDate: "2026-09-01",
    description: "",
    hearAboutUs: "Website / Search Engine",
    attachmentName: "",
  });

  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableServices = [
    "Architectural Design",
    "Building Design",
    "Structural Engineering",
    "Engineering Consultancy",
    "Urban Planning",
    "Land & GIS Surveying",
    "Landscaping & Renovation",
    "Interior Design",
    "Procurement & Materials Supply",
    "Industrial Welding",
    "Metal Fabrication",
    "Aluminum Installation",
    "Upholstery",
    "Interior Fittings",
  ];

  const toggleService = (srv: string) => {
    if (formData.requiredServices.includes(srv)) {
      setFormData({
        ...formData,
        requiredServices: formData.requiredServices.filter((s) => s !== srv),
      });
    } else {
      setFormData({
        ...formData,
        requiredServices: [...formData.requiredServices, srv],
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        attachmentName: e.target.files[0].name,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.description) {
      alert("Please complete the required fields: Full Name, Phone Number, and Project Description.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      onSubmitQuote(formData);
      const generatedId =
        "ELY-QUOTE-2026-" + Math.floor(1000 + Math.random() * 9000);
      setSubmittedId(generatedId);
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <section className="py-16 sm:py-24 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3 py-1 rounded border border-emerald-800 inline-block mb-3">
              Lead Generation & Proposal Request
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {t("quoteTitle")}
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-slate-300">
              {t("quoteSubtitle")}
            </p>
          </div>
        </ScrollReveal>

        {submittedId ? (
          /* Submission Success View */
          <div className="bg-slate-800 rounded-xl border border-emerald-700/80 p-8 text-center space-y-6 shadow-2xl animate-fadeIn">
            <div className="w-16 h-16 bg-emerald-950 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-700">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">
                {t("quoteSuccessTitle")}
              </h3>
              <p className="text-xs text-slate-300">
                {t("quoteSuccessDesc")}
              </p>
              <div className="font-mono text-xl font-extrabold text-emerald-400 bg-slate-900 py-2.5 px-4 rounded border border-slate-700 inline-block tracking-wider">
                {submittedId}
              </div>
            </div>

            <div className="bg-slate-900/80 p-5 rounded border border-slate-700/80 text-left text-xs space-y-2 max-w-lg mx-auto">
              <p className="font-bold text-emerald-300 uppercase tracking-wider">
                Proposal Summary Confirmation
              </p>
              <p className="text-slate-300">
                <span className="text-slate-400">Client:</span> {formData.fullName}{" "}
                {formData.company ? `(${formData.company})` : ""}
              </p>
              <p className="text-slate-300">
                <span className="text-slate-400">Project Type:</span> {formData.projectType} |{" "}
                <span className="text-slate-400">Location:</span> {formData.location}
              </p>
              <p className="text-slate-300">
                <span className="text-slate-400">Selected Services:</span>{" "}
                {formData.requiredServices.join(", ")}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={() => {
                  alert(
                    `Generating PDF Summary for ${submittedId}...\n\nELYGON Technical Proposal Brief generated.`
                  );
                }}
                className="bg-[#8B1E24] hover:bg-[#9B1B22] text-white text-xs font-bold py-3 px-5 rounded shadow flex items-center gap-2 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-rose-200" />
                <span>{t("downloadProposalBtn")}</span>
              </button>

              <button
                onClick={() => {
                  setSubmittedId(null);
                  setFormData({
                    fullName: "",
                    company: "",
                    phone: "",
                    email: "",
                    whatsApp: "",
                    projectType: "Commercial",
                    requiredServices: ["Architectural Design"],
                    location: "Conakry, Guinea",
                    budgetRange: "$100,000 - $250,000",
                    timeline: "3 - 6 Months",
                    preferredStartDate: "2026-09-01",
                    description: "",
                    hearAboutUs: "Website / Search Engine",
                    attachmentName: "",
                  });
                }}
                className="bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-bold py-3 px-4 rounded transition-colors cursor-pointer"
              >
                Submit New Inquiry
              </button>
            </div>
          </div>
        ) : (
          /* Quote Request Form */
          <ScrollReveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="bg-slate-800/90 rounded-xl border border-slate-700/90 p-6 sm:p-10 shadow-2xl space-y-6"
            >
              {/* Section 1: Contact Details */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider pb-2 border-b border-slate-700 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>1. Client Contact & Corporate Information</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {t("fullName")} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="e.g. Ing. Ousmane Bah"
                      className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-3 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {t("companyName")}
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      placeholder="e.g. Atlantic Logistics Corp"
                      className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-3 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {t("phoneNumber")} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+224 620 00 00 00"
                      className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-3 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {t("emailAddress")}
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="client@domain.gn"
                      className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-3 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {t("whatsAppNumber")}
                    </label>
                    <input
                      type="tel"
                      value={formData.whatsApp}
                      onChange={(e) =>
                        setFormData({ ...formData, whatsApp: e.target.value })
                      }
                      placeholder="+224 620 00 00 00"
                      className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-3 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {t("projectLocation")} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                      placeholder="e.g. Kaloum, Conakry / Kankan"
                      className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-3 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Project Parameters & Required Services */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider pb-2 border-b border-slate-700 flex items-center gap-2">
                  <Building className="w-4 h-4 text-emerald-400" />
                  <span>2. Project Scope & Required Services</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {t("projectType")}
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) =>
                        setFormData({ ...formData, projectType: e.target.value })
                      }
                      className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    >
                      <option value="Commercial">Commercial Building / Office</option>
                      <option value="Residential">Residential Villa / Apartments</option>
                      <option value="Industrial">Industrial Facility / Warehouse</option>
                      <option value="Infrastructure">Civil Infrastructure / Land</option>
                      <option value="Institutional">Institutional / Healthcare</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {t("budgetRange")}
                    </label>
                    <select
                      value={formData.budgetRange}
                      onChange={(e) =>
                        setFormData({ ...formData, budgetRange: e.target.value })
                      }
                      className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    >
                      <option value="Under $50,000">Under $50,000</option>
                      <option value="$50,000 - $100,000">$50,000 - $100,000</option>
                      <option value="$100,000 - $250,000">$100,000 - $250,000</option>
                      <option value="$250,000 - $500,000">$250,000 - $500,000</option>
                      <option value="$500,000 - $1,000,000">$500,000 - $1,000,000</option>
                      <option value="$1,000,000+">$1,000,000+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {t("timeline")}
                    </label>
                    <select
                      value={formData.timeline}
                      onChange={(e) =>
                        setFormData({ ...formData, timeline: e.target.value })
                      }
                      className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-3 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    >
                      <option value="Urgent (< 1 Month)">Urgent (&lt; 1 Month)</option>
                      <option value="1 - 3 Months">1 - 3 Months</option>
                      <option value="3 - 6 Months">3 - 6 Months</option>
                      <option value="6 - 12 Months">6 - 12 Months</option>
                      <option value="12+ Months">12+ Months</option>
                    </select>
                  </div>
                </div>

                {/* Multi-select Service Checkboxes */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    {t("requiredServices")}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {availableServices.map((srv) => {
                      const isChecked = formData.requiredServices.includes(srv);
                      return (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => toggleService(srv)}
                          className={`p-2 rounded text-left text-xs font-medium border transition-colors flex items-center justify-between cursor-pointer ${
                            isChecked
                              ? "bg-[#0A3D2E] text-emerald-200 border-emerald-500"
                              : "bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700"
                          }`}
                        >
                          <span className="line-clamp-1">{srv}</span>
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 ml-1" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Section 3: Description & File Attachments */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider pb-2 border-b border-slate-700 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>3. Detailed Description & Drawings</span>
                </h3>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {t("description")} *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Provide a brief summary of the site dimensions, required floors, structural materials, special finishing, or technical execution needs..."
                    className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-3 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                {/* Upload Drop Zone */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {t("uploadDrawings")}
                  </label>
                  <div className="border-2 border-dashed border-slate-700 hover:border-emerald-500 rounded-lg p-4 text-center cursor-pointer bg-slate-900/60 transition-colors relative">
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <UploadCloud className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                    <p className="text-xs text-slate-300 font-medium">
                      {formData.attachmentName
                        ? `Attached: ${formData.attachmentName}`
                        : "Click or drag project drawings / BOQ files (PDF, DWG, PNG)"}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#8B1E24] hover:bg-[#9B1B22] disabled:opacity-50 text-white font-bold text-sm py-4 px-6 rounded shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Generating Proposal Brief...</span>
                ) : (
                  <>
                    <span>{t("submitQuoteBtn")}</span>
                    <Send className="w-4 h-4 text-rose-200" />
                  </>
                )}
              </button>
            </form>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
};
