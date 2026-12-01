import { useState, useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { SYSTEM_INFO } from '../data/knowledgeBase';

interface PdfViewerModalProps {
  isOpen: boolean;
  initialPage: number;
  onClose: () => void;
}

const PDF_BOOKMARKS = [
  { label: 'Cover', page: 1 },
  { label: 'Contents', page: 4 },
  { label: 'Part 1: Sign In', page: 6 },
  { label: 'Part 2: Dashboard', page: 10 },
  { label: 'Part 3: Students', page: 13 },
  { label: 'Part 4: Admission', page: 19 },
  { label: 'Part 5: Schedule', page: 33 },
  { label: 'Part 6: Staff', page: 41 },
  { label: 'Part 7: System', page: 50 },
  { label: 'Part 8: School Year', page: 59 },
  { label: 'Part 9: Quick Answers', page: 62 },
];

export function PdfViewerModal({ isOpen, initialPage, onClose }: PdfViewerModalProps) {
  const [currentPage, setCurrentPage] = useState(initialPage);

  useEffect(() => {
    setCurrentPage(initialPage);
  }, [initialPage]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const pdfSrc = `${SYSTEM_INFO.pdfPath}#page=${currentPage}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Official CNHS School System User Guide PDF"
    >
      <div className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-4 py-3 sm:px-6">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              CNHS School System Step-by-Step User Guide
            </h2>
            <p className="text-xs text-slate-500 tabular-nums">
              {SYSTEM_INFO.version} · {SYSTEM_INFO.schoolYear} · Viewing Page {currentPage} of 63
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={SYSTEM_INFO.pdfPath}
              download="CNHS_School_System_User_Guide.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <a
              href={pdfSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>New Tab</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              aria-label="Close PDF viewer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Page Jump Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-200 bg-slate-50 px-4 py-2 sm:px-6">
          <span className="mr-1 text-xs font-semibold text-slate-500 whitespace-nowrap shrink-0">
            Jump to:
          </span>
          {PDF_BOOKMARKS.map((bm) => {
            const active = currentPage === bm.page;
            return (
              <button
                key={bm.page}
                type="button"
                onClick={() => setCurrentPage(bm.page)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-blue-700 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {bm.label} (p.{bm.page})
              </button>
            );
          })}
        </div>

        {/* PDF Canvas */}
        <div className="relative flex-1 bg-slate-100">
          <iframe
            key={pdfSrc}
            src={pdfSrc}
            title="CNHS School System User Guide PDF"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
