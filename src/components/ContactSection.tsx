import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { ScrollReveal } from "./ScrollReveal";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  Globe,
  ChevronRight,
} from "lucide-react";

interface ContactSectionProps {
  onRequestQuote: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onRequestQuote }) => {
  const { language, t } = useLanguage();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;
    setSentSuccess(true);
  };

  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0A3D2E] bg-emerald-100/80 px-3 py-1 rounded border border-emerald-200 inline-block mb-3">
              Direct Corporate Contact
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t("contactTitle")}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              {t("contactSubtitle")}
            </p>
          </div>
        </ScrollReveal>

        {/* Quick-Action Bar */}
        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-12 max-w-4xl mx-auto">
            <a
              href="tel:+224620112233"
              className="bg-[#0A3D2E] hover:bg-[#0D4E3B] text-white p-3.5 rounded-lg text-center font-bold text-xs shadow flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-emerald-300" />
              <span>{t("callUsBtn")}</span>
            </a>

            <a
              href="https://wa.me/224620112233"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-700 hover:bg-emerald-600 text-white p-3.5 rounded-lg text-center font-bold text-xs shadow flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-emerald-200" />
              <span>{t("whatsAppUsBtn")}</span>
            </a>

            <a
              href="mailto:contact@elygon.gn"
              className="bg-slate-800 hover:bg-slate-700 text-white p-3.5 rounded-lg text-center font-bold text-xs shadow flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4 text-slate-300" />
              <span>{t("sendEmailBtn")}</span>
            </a>

            <button
              onClick={onRequestQuote}
              className="bg-[#8B1E24] hover:bg-[#9B1B22] text-white p-3.5 rounded-lg text-center font-bold text-xs shadow flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>{t("navRequestQuote")}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </ScrollReveal>

        {/* Grid Layout: Left Info & Interactive Map, Right Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Office Details */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal delay={0.15}>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-5">
                <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
                  ELYGON Corporate Offices
                </h3>

                <div className="space-y-4 text-xs text-slate-700">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-emerald-50 text-[#0A3D2E] rounded border border-emerald-100 shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block mb-0.5">
                        {t("officeAddressLabel")}
                      </span>
                      <p className="leading-relaxed text-slate-600">
                        {t("officeAddressVal")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-emerald-50 text-[#0A3D2E] rounded border border-emerald-100 shrink-0 mt-0.5">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block mb-0.5">
                        {t("telephoneLabel")}
                      </span>
                      <p className="font-mono text-slate-700">
                        +224 620 11 22 33 / +224 664 44 55 66
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-emerald-50 text-[#0A3D2E] rounded border border-emerald-100 shrink-0 mt-0.5">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block mb-0.5">
                        {t("emailAddressLabel")}
                      </span>
                      <p className="font-mono text-slate-700">
                        contact@elygon.gn | projects@elygon.gn
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-emerald-50 text-[#0A3D2E] rounded border border-emerald-100 shrink-0 mt-0.5">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block mb-0.5">
                        {t("businessHoursLabel")}
                      </span>
                      <p className="text-slate-600">{t("workingHours")}</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Interactive Location Map Representation */}
            <ScrollReveal delay={0.2}>
              <div className="bg-slate-900 rounded-xl border border-slate-800 p-4 text-white space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5" />
                    <span>Conakry Headquarters Map</span>
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    GPS: 9.5092° N, 13.7122° W
                  </span>
                </div>

                <div className="relative h-48 rounded bg-slate-950 overflow-hidden border border-slate-800 flex items-center justify-center text-center p-4">
                  <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:12px_12px]" />
                  <div className="relative z-10 space-y-2">
                    <div className="w-8 h-8 bg-[#8B1E24] text-white rounded-full flex items-center justify-center mx-auto shadow-md border border-rose-400 animate-pulse">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <p className="font-bold text-xs text-white">
                      ELYGON Corporate Tower • Kaloum, Conakry
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Regional Site Hubs: Kankan | Kindia | Labé
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={0.25}>
              <div className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-xs">
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {t("sendMessageTitle")}
                </h3>
                <p className="text-xs text-slate-500 mb-6">
                  Send a direct message to ELYGON's corporate administration team.
                </p>

                {sentSuccess ? (
                  <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-lg text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                    <h4 className="text-base font-bold text-slate-900">
                      Message Sent Successfully
                    </h4>
                    <p className="text-xs text-slate-600">
                      Thank you for writing to ELYGON. Our administrative office will reply within 24 business hours.
                    </p>
                    <button
                      onClick={() => setSentSuccess(false)}
                      className="bg-[#0A3D2E] text-white font-bold text-xs px-4 py-2 rounded cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full Name"
                          className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#0A3D2E]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Email Address"
                          className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#0A3D2E]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+224..."
                        className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#0A3D2E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Your Message *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="How can ELYGON support your project?"
                        className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#0A3D2E]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#0A3D2E] hover:bg-[#0D4E3B] text-white font-bold text-xs py-3 px-4 rounded transition-colors shadow flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>SEND MESSAGE</span>
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
