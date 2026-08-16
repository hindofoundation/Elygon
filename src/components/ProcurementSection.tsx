import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { MATERIAL_ITEMS } from "../data/mockData";
import { MaterialItem } from "../types";
import { ScrollReveal } from "./ScrollReveal";
import {
  Truck,
  Globe,
  Building,
  CheckCircle2,
  ShieldCheck,
  Plus,
  Trash2,
  Send,
  Calculator,
} from "lucide-react";

interface ProcurementSectionProps {
  onSubmitProcurementRequest: (data: any) => void;
}

export const ProcurementSection: React.FC<ProcurementSectionProps> = ({
  onSubmitProcurementRequest,
}) => {
  const { language, t } = useLanguage();

  // Material Calculator state
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>(MATERIAL_ITEMS[0].id);
  const [quantity, setQuantity] = useState<number>(10);
  const [cartItems, setCartItems] = useState<
    { item: MaterialItem; qty: number; estimatedCost: string }[]
  >([
    {
      item: MATERIAL_ITEMS[0],
      qty: 15,
      estimatedCost: "$13,500 - $14,700",
    },
    {
      item: MATERIAL_ITEMS[1],
      qty: 500,
      estimatedCost: "$4,250 - $5,000",
    },
  ]);

  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("Conakry, Guinea");
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const handleAddToCart = () => {
    const mat = MATERIAL_ITEMS.find((m) => m.id === selectedMaterialId);
    if (!mat) return;

    // Estimate range calculation
    let rangeText = mat.estimatedPriceRange;
    if (mat.id === "mat-1") rangeText = `$${(quantity * 850).toLocaleString()} - $${(quantity * 980).toLocaleString()}`;
    else if (mat.id === "mat-2") rangeText = `$${(quantity * 8.5).toLocaleString()} - $${(quantity * 10).toLocaleString()}`;
    else if (mat.id === "mat-3") rangeText = `$${(quantity * 14).toLocaleString()} - $${(quantity * 22).toLocaleString()}`;
    else if (mat.id === "mat-4") rangeText = `$${(quantity * 80).toLocaleString()} - $${(quantity * 120).toLocaleString()}`;
    else rangeText = `${quantity} ${mat.unit}s @ ${mat.estimatedPriceRange}`;

    setCartItems([...cartItems, { item: mat, qty: quantity, estimatedCost: rangeText }]);
  };

  const handleRemoveFromCart = (index: number) => {
    setCartItems(cartItems.filter((_, idx) => idx !== index));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) {
      alert("Please enter your name and phone number.");
      return;
    }

    const payload = {
      fullName,
      company,
      phone,
      email,
      location,
      itemsRequested: cartItems.map((c) => ({
        name: language === "fr" ? c.item.nameFr : c.item.name,
        qty: `${c.qty} ${c.item.unit}`,
        estimatedCost: c.estimatedCost,
      })),
      additionalNotes: "Material Sourcing Request generated via ELYGON Procurement Estimator",
    };

    onSubmitProcurementRequest(payload);
    setSubmittedMessage("ELY-PROC-2026-" + Math.floor(1000 + Math.random() * 9000));
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0A3D2E] bg-emerald-50 px-3 py-1 rounded border border-emerald-200 inline-block mb-3">
              Supply Chain & Material Quality
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t("procurementTitle")}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              {t("procurementSubtitle")}
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <ScrollReveal delay={0.05}>
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 h-full">
              <div className="w-10 h-10 bg-emerald-100 text-[#0A3D2E] rounded flex items-center justify-center mb-4 font-bold">
                <Building className="w-5 h-5 text-[#0A3D2E]" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                {t("localSourcingTitle")}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t("localSourcingDesc")}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 h-full">
              <div className="w-10 h-10 bg-emerald-100 text-[#0A3D2E] rounded flex items-center justify-center mb-4 font-bold">
                <Globe className="w-5 h-5 text-[#0A3D2E]" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                {t("intSourcingTitle")}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t("intSourcingDesc")}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.19}>
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 h-full">
              <div className="w-10 h-10 bg-emerald-100 text-[#0A3D2E] rounded flex items-center justify-center mb-4 font-bold">
                <ShieldCheck className="w-5 h-5 text-[#0A3D2E]" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                {t("supplierNetworkTitle")}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t("supplierNetworkDesc")}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.26}>
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 h-full">
              <div className="w-10 h-10 bg-emerald-100 text-[#0A3D2E] rounded flex items-center justify-center mb-4 font-bold">
                <Truck className="w-5 h-5 text-[#0A3D2E]" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                {t("deliveryCoordTitle")}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t("deliveryCoordDesc")}
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Interactive Material Procurement Estimator Hub */}
        <ScrollReveal delay={0.2}>
          <div className="bg-slate-900 text-white rounded-xl border border-slate-800 shadow-xl overflow-hidden p-6 sm:p-8">
            <div className="max-w-3xl mb-8">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Calculator className="w-4 h-4 text-emerald-400" />
                <span>Interactive Material Procurement Estimator</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {t("calcTitle")}
              </h3>
              <p className="text-xs text-slate-300">
                {t("calcSubtitle")}
              </p>
            </div>

            {submittedMessage ? (
              <div className="bg-emerald-950/80 border border-emerald-700/80 p-6 rounded-lg text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold text-white">
                  MATERIAL PROCUREMENT REQUEST RECEIVED
                </h4>
                <p className="text-xs text-slate-300">
                  Your procurement reference number is:{" "}
                  <span className="font-mono font-bold text-emerald-300 text-sm">
                    {submittedMessage}
                  </span>
                </p>
                <p className="text-xs text-slate-400">
                  An ELYGON Supply Chain Logistics Specialist will contact you shortly with formal availability, unit discounts, and site delivery terms.
                </p>
                <button
                  onClick={() => setSubmittedMessage(null)}
                  className="bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded transition-colors cursor-pointer"
                >
                  Create Another Request
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Material Picker */}
                <div className="lg:col-span-6 bg-slate-800/80 p-5 rounded-lg border border-slate-700 space-y-4">
                  <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider pb-2 border-b border-slate-700">
                    Select Material & Quantity
                  </h4>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Construction Material Item
                    </label>
                    <select
                      value={selectedMaterialId}
                      onChange={(e) => setSelectedMaterialId(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    >
                      {MATERIAL_ITEMS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {language === "fr" ? item.nameFr : item.name} ({item.category})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Estimated Quantity
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        max={10000}
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      />
                      <span className="text-xs font-semibold text-emerald-300 min-w-[70px]">
                        {
                          MATERIAL_ITEMS.find((m) => m.id === selectedMaterialId)?.[
                            language === "fr" ? "unitFr" : "unit"
                          ]
                        }
                      </span>
                    </div>
                  </div>

                  {/* Selected Item Info preview */}
                  {(() => {
                    const currentMat = MATERIAL_ITEMS.find((m) => m.id === selectedMaterialId);
                    if (!currentMat) return null;
                    return (
                      <div className="bg-slate-900/90 p-3 rounded border border-slate-800 text-xs space-y-1">
                        <p className="text-slate-300 leading-snug">
                          {language === "fr" ? currentMat.descriptionFr : currentMat.description}
                        </p>
                        <p className="text-emerald-400 font-mono text-[11px] pt-1">
                          Ref Price: {currentMat.estimatedPriceRange} | Sourcing: {currentMat.sourcingType}
                        </p>
                      </div>
                    );
                  })()}

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs py-2.5 px-4 rounded transition-colors flex items-center justify-center gap-2 shadow cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t("addMaterialBtn")}</span>
                  </button>
                </div>

                {/* Right Column: Procurement Request Cart & Contact Info */}
                <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider pb-2 border-b border-slate-800 flex items-center justify-between">
                      <span>Requested Materials Summary</span>
                      <span className="text-slate-400 text-[10px] font-normal">
                        {cartItems.length} Item(s)
                      </span>
                    </h4>

                    {/* Cart Table */}
                    <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                      {cartItems.length === 0 ? (
                        <p className="text-xs text-slate-400 italic py-4 text-center">
                          No materials added yet. Select an item on the left to estimate costs.
                        </p>
                      ) : (
                        cartItems.map((cart, idx) => (
                          <div
                            key={idx}
                            className="bg-slate-800/90 p-2.5 rounded border border-slate-700/80 flex items-center justify-between text-xs"
                          >
                            <div>
                              <p className="font-bold text-white leading-tight">
                                {language === "fr" ? cart.item.nameFr : cart.item.name}
                              </p>
                              <p className="text-[11px] text-emerald-300 font-mono">
                                Qty: {cart.qty} {language === "fr" ? cart.item.unitFr : cart.item.unit} | Est: {cart.estimatedCost}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveFromCart(idx)}
                              className="p-1 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                              title="Remove Material"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Contact Fields for Bulk Inquiry */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div>
                        <input
                          type="text"
                          placeholder="Full Name *"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-2.5 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="Company / Organization"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-2.5 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <input
                          type="tel"
                          placeholder="Phone Number *"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-2.5 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <input
                          type="email"
                          placeholder="Email Address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded p-2.5 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={cartItems.length === 0}
                      className="w-full bg-[#8B1E24] hover:bg-[#9B1B22] disabled:opacity-50 text-white font-bold text-xs py-3 px-4 rounded transition-all shadow flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-rose-200" />
                      <span>{t("submitMaterialReqBtn")}</span>
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
