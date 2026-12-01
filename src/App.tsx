import { useState } from 'react';
import { TopBar, type NavTab } from './components/TopBar';
import { HomeView } from './components/HomeView';
import { TroubleshooterView } from './components/TroubleshooterView';
import { DocumentationView } from './components/DocumentationView';
import { RoleGuidesView } from './components/RoleGuidesView';
import { SchoolYearView } from './components/SchoolYearView';
import { GlossaryView } from './components/GlossaryView';
import { PdfViewerModal } from './components/PdfViewerModal';
import { SYSTEM_INFO } from './data/knowledgeBase';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [activeSectionId, setActiveSectionId] = useState<string>('1.1');
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [pdfPage, setPdfPage] = useState(1);

  const handleNavigate = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    setActiveTab('docs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPdf = (page = 1) => {
    setPdfPage(page);
    setPdfModalOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeTab={activeTab}
        onNavigate={handleNavigate}
        onOpenPdf={handleOpenPdf}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenSection={handleOpenSection}
            onOpenPdf={handleOpenPdf}
          />
        )}
        {activeTab === 'troubleshooter' && (
          <TroubleshooterView
            onOpenSection={handleOpenSection}
            onOpenPdf={handleOpenPdf}
          />
        )}
        {activeTab === 'docs' && (
          <DocumentationView
            activeSectionId={activeSectionId}
            onSelectSection={(id) => {
              setActiveSectionId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenPdf={handleOpenPdf}
          />
        )}
        {activeTab === 'roles' && (
          <RoleGuidesView
            onOpenSection={handleOpenSection}
            onOpenPdf={handleOpenPdf}
          />
        )}
        {activeTab === 'school-year' && (
          <SchoolYearView
            onOpenSection={handleOpenSection}
            onOpenPdf={handleOpenPdf}
          />
        )}
        {activeTab === 'glossary' && (
          <GlossaryView onOpenSection={handleOpenSection} />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            Cuenca National High School · {SYSTEM_INFO.shortName}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={SYSTEM_INFO.systemUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-700 hover:text-blue-700 hover:underline"
            >
              Open {SYSTEM_INFO.systemHostLabel}
            </a>
            <a
              href={SYSTEM_INFO.pdfPath}
              download="CNHS_School_System_User_Guide.pdf"
              className="font-medium text-slate-700 hover:text-blue-700 hover:underline"
            >
              Download Full Guide (PDF)
            </a>
            <button
              type="button"
              onClick={() => handleNavigate('glossary')}
              className="font-medium text-slate-700 hover:text-blue-700 hover:underline cursor-pointer"
            >
              School Support Contacts
            </button>
          </div>
        </div>
      </footer>

      <PdfViewerModal
        isOpen={pdfModalOpen}
        initialPage={pdfPage}
        onClose={() => setPdfModalOpen(false)}
      />
    </div>
  );
}
