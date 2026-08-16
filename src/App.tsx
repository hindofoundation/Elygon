import React, { useState, useEffect } from "react";
import { LanguageProvider } from "./context/LanguageContext";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ValueProps } from "./components/ValueProps";
import { ServicesOverview } from "./components/ServicesOverview";
import { TechnicalExecutionSection } from "./components/TechnicalExecutionSection";
import { ProjectsPortfolio } from "./components/ProjectsPortfolio";
import { ProcurementSection } from "./components/ProcurementSection";
import { ProjectProcessSection } from "./components/ProjectProcessSection";
import { AboutUsSection } from "./components/AboutUsSection";
import { QuoteSection } from "./components/QuoteSection";
import { NewsSection } from "./components/NewsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { AIConsultantModal } from "./components/AIConsultantModal";
import { AdminCMSModal } from "./components/AdminCMSModal";
import { QuoteFormData } from "./types";

export function AppContent() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [isAIConsultantOpen, setIsAIConsultantOpen] = useState<boolean>(false);
  const [isAdminCMSOpen, setIsAdminCMSOpen] = useState<boolean>(false);

  // In-memory leads storage
  const [quoteRequests, setQuoteRequests] = useState<QuoteFormData[]>([]);
  const [procurementRequests, setProcurementRequests] = useState<any[]>([]);

  const handleQuoteSubmit = (data: QuoteFormData) => {
    setQuoteRequests((prev) => [data, ...prev]);

    // Async server sync attempt
    fetch("/api/quote-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch(() => {});
  };

  const handleProcurementSubmit = (data: any) => {
    setProcurementRequests((prev) => [data, ...prev]);

    fetch("/api/procurement-inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch(() => {});
  };

  const navigateToTab = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-emerald-900 selection:text-emerald-100">
      {/* Sticky Corporate Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onRequestQuote={() => navigateToTab("quote")}
        onOpenAIConsultant={() => setIsAIConsultantOpen(true)}
        onOpenAdminCMS={() => setIsAdminCMSOpen(true)}
      />

      {/* Main Content Render by Active Tab */}
      <main className="flex-1">
        {activeTab === "home" && (
          <>
            <Hero
              onRequestQuote={() => navigateToTab("quote")}
              onExploreServices={() => navigateToTab("services")}
            />
            <ValueProps />
            <ServicesOverview
              onRequestQuote={() => navigateToTab("quote")}
              onDiscussMaterials={() => navigateToTab("procurement")}
            />
            <TechnicalExecutionSection
              onRequestQuote={() => navigateToTab("quote")}
            />
            <ProjectsPortfolio
              onRequestQuote={() => navigateToTab("quote")}
            />
            <ProcurementSection
              onSubmitProcurementRequest={handleProcurementSubmit}
            />
            <ProjectProcessSection />
            <AboutUsSection
              onRequestQuote={() => navigateToTab("quote")}
              onOpenAIConsultant={() => setIsAIConsultantOpen(true)}
            />
            <NewsSection />
            <ContactSection
              onRequestQuote={() => navigateToTab("quote")}
            />
          </>
        )}

        {activeTab === "about" && (
          <>
            <AboutUsSection
              onRequestQuote={() => navigateToTab("quote")}
              onOpenAIConsultant={() => setIsAIConsultantOpen(true)}
            />
            <ValueProps />
            <ProjectProcessSection />
          </>
        )}

        {activeTab === "services" && (
          <>
            <ServicesOverview
              onRequestQuote={() => navigateToTab("quote")}
              onDiscussMaterials={() => navigateToTab("procurement")}
            />
            <TechnicalExecutionSection
              onRequestQuote={() => navigateToTab("quote")}
            />
          </>
        )}

        {activeTab === "projects" && (
          <ProjectsPortfolio
            onRequestQuote={() => navigateToTab("quote")}
          />
        )}

        {activeTab === "procurement" && (
          <ProcurementSection
            onSubmitProcurementRequest={handleProcurementSubmit}
          />
        )}

        {activeTab === "process" && <ProjectProcessSection />}

        {activeTab === "news" && <NewsSection />}

        {activeTab === "contact" && (
          <ContactSection
            onRequestQuote={() => navigateToTab("quote")}
          />
        )}

        {activeTab === "quote" && (
          <QuoteSection onSubmitQuote={handleQuoteSubmit} />
        )}
      </main>

      {/* Corporate Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenAdminCMS={() => setIsAdminCMSOpen(true)}
      />

      {/* ELYGON AI Engineering Consultant Modal */}
      <AIConsultantModal
        isOpen={isAIConsultantOpen}
        onClose={() => setIsAIConsultantOpen(false)}
        onRequestQuote={() => navigateToTab("quote")}
      />

      {/* ELYGON Staff / Admin Portal Modal */}
      <AdminCMSModal
        isOpen={isAdminCMSOpen}
        onClose={() => setIsAdminCMSOpen(false)}
        quoteRequests={quoteRequests}
        procurementRequests={procurementRequests}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
