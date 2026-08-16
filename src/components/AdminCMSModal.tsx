import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import {
  SlidersHorizontal,
  FileText,
  Truck,
  Building,
  CheckCircle2,
  X,
  Search,
  Download,
  Trash2,
  Plus,
  BarChart2,
} from "lucide-react";

interface AdminCMSModalProps {
  isOpen: boolean;
  onClose: () => void;
  quoteRequests: any[];
  procurementRequests: any[];
}

export const AdminCMSModal: React.FC<AdminCMSModalProps> = ({
  isOpen,
  onClose,
  quoteRequests,
  procurementRequests,
}) => {
  const [activeTab, setActiveTab] = useState<"quotes" | "procurement" | "overview">("overview");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-xl border border-slate-300 max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl my-8 text-slate-900">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-slate-900 text-white p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-slate-800 rounded flex items-center justify-center border border-slate-700">
              <SlidersHorizontal className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                ELYGON Corporate Administration Portal
              </h3>
              <p className="text-xs text-slate-400">
                Lead Management, Procurement Orders & Project Control
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="bg-slate-100 p-2 border-b border-slate-200 flex items-center gap-2 text-xs font-bold">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2 rounded transition-colors flex items-center gap-1.5 ${
              activeTab === "overview"
                ? "bg-[#0A3D2E] text-white shadow-xs"
                : "text-slate-700 hover:bg-slate-200"
            }`}
          >
            <BarChart2 className="w-4 h-4" />
            <span>Dashboard Overview</span>
          </button>

          <button
            onClick={() => setActiveTab("quotes")}
            className={`px-4 py-2 rounded transition-colors flex items-center gap-1.5 ${
              activeTab === "quotes"
                ? "bg-[#0A3D2E] text-white shadow-xs"
                : "text-slate-700 hover:bg-slate-200"
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Quote Inquiries ({quoteRequests.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("procurement")}
            className={`px-4 py-2 rounded transition-colors flex items-center gap-1.5 ${
              activeTab === "procurement"
                ? "bg-[#0A3D2E] text-white shadow-xs"
                : "text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>Procurement Requests ({procurementRequests.length})</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-emerald-50 p-5 rounded-lg border border-emerald-200">
                  <span className="text-xs font-bold text-[#0A3D2E] uppercase block mb-1">
                    Active Quote Inquiries
                  </span>
                  <span className="text-3xl font-extrabold text-[#0A3D2E] font-mono">
                    {quoteRequests.length}
                  </span>
                  <p className="text-[11px] text-slate-600 mt-1">
                    Awaiting technical proposal formulation
                  </p>
                </div>

                <div className="bg-rose-50 p-5 rounded-lg border border-rose-200">
                  <span className="text-xs font-bold text-[#8B1E24] uppercase block mb-1">
                    Procurement Estimates
                  </span>
                  <span className="text-3xl font-extrabold text-[#8B1E24] font-mono">
                    {procurementRequests.length}
                  </span>
                  <p className="text-[11px] text-slate-600 mt-1">
                    Pending supplier availability check
                  </p>
                </div>

                <div className="bg-slate-100 p-5 rounded-lg border border-slate-300">
                  <span className="text-xs font-bold text-slate-800 uppercase block mb-1">
                    System Status
                  </span>
                  <span className="text-3xl font-extrabold text-emerald-700 font-mono">
                    ONLINE
                  </span>
                  <p className="text-[11px] text-slate-600 mt-1">
                    All API services & Gemini AI operational
                  </p>
                </div>
              </div>

              <div className="bg-slate-900 text-white p-6 rounded-lg border border-slate-800 space-y-3">
                <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-wider">
                  ELYGON Administration Guidelines
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Submitted quote inquiries and material procurement requests are logged directly in memory during live preview sessions. All client requests contain complete contact information, budget constraints, and project scopes ready for engineering review.
                </p>
              </div>
            </div>
          )}

          {activeTab === "quotes" && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900">
                Submitted Project Quote Inquiries
              </h4>

              {quoteRequests.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-500">
                  No quote inquiries submitted yet during this session.
                </div>
              ) : (
                <div className="space-y-3">
                  {quoteRequests.map((req, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs space-y-2"
                    >
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <span className="font-bold text-[#0A3D2E] text-sm">
                          {req.fullName} {req.company ? `(${req.company})` : ""}
                        </span>
                        <span className="font-mono text-[10px] bg-slate-200 px-2 py-0.5 rounded text-slate-700">
                          {req.projectType}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-slate-600">
                        <p>
                          <strong className="text-slate-800">Phone:</strong> {req.phone}
                        </p>
                        <p>
                          <strong className="text-slate-800">Email:</strong> {req.email || "N/A"}
                        </p>
                        <p>
                          <strong className="text-slate-800">Location:</strong> {req.location}
                        </p>
                        <p>
                          <strong className="text-slate-800">Budget:</strong> {req.budgetRange}
                        </p>
                        <p className="col-span-2">
                          <strong className="text-slate-800">Services:</strong>{" "}
                          {Array.isArray(req.requiredServices)
                            ? req.requiredServices.join(", ")
                            : req.requiredServices}
                        </p>
                      </div>
                      <p className="bg-white p-2 rounded border border-slate-200 text-slate-700 italic">
                        "{req.description}"
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "procurement" && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900">
                Material Procurement Requests
              </h4>

              {procurementRequests.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-500">
                  No material procurement requests submitted yet during this session.
                </div>
              ) : (
                <div className="space-y-3">
                  {procurementRequests.map((proc, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs space-y-2"
                    >
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <span className="font-bold text-[#8B1E24] text-sm">
                          {proc.fullName} {proc.company ? `(${proc.company})` : ""}
                        </span>
                        <span className="font-mono text-[10px] bg-emerald-100 text-[#0A3D2E] px-2 py-0.5 rounded">
                          {proc.location}
                        </span>
                      </div>
                      <p className="text-slate-600">
                        <strong className="text-slate-800">Contact:</strong> {proc.phone} | {proc.email}
                      </p>
                      <div className="space-y-1 pt-1">
                        <strong className="text-slate-800 block">Items Requested:</strong>
                        {proc.itemsRequested &&
                          proc.itemsRequested.map((item: any, i: number) => (
                            <div
                              key={i}
                              className="bg-white p-2 rounded border border-slate-200 flex items-center justify-between font-mono text-[11px]"
                            >
                              <span>{item.name} ({item.qty})</span>
                              <span className="text-emerald-700 font-bold">{item.estimatedCost}</span>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
