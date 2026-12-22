import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, GraduationCap, Briefcase, Sparkles, ExternalLink } from 'lucide-react';
import { profileData } from '../../data/profile';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('modal-open');
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const downloadHref = profileData.resume.downloadUrl.startsWith('#') || profileData.resume.downloadUrl.startsWith('http') || profileData.resume.downloadUrl.startsWith('/')
    ? profileData.resume.downloadUrl
    : `/${profileData.resume.downloadUrl}`;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Curriculum Vitae"
        className="resume-modal-overlay fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto cursor-default"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="modal-backdrop fixed inset-0 bg-black/80 backdrop-blur-md cursor-default"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="modal-surface relative w-full max-w-2xl bg-[#0d0e17] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 cursor-default"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume modal"
            className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer z-20"
          >
            <X size={20} />
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-brand-violet/10 border border-brand-violet/30 flex items-center justify-center text-brand-violet">
              <FileText size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Curriculum Vitae</h3>
              <p className="text-sm text-slate-400">{profileData.name} • {profileData.resume.previewTitle}</p>
            </div>
          </div>

          <div className="space-y-4 text-sm text-slate-300 mb-8 bg-surface-100/50 p-5 rounded-2xl border border-white/5">
            <div className="flex items-start gap-3">
              <GraduationCap className="text-brand-cyan shrink-0 mt-0.5" size={18} />
              <div>
                <p className="font-semibold text-white">{profileData.education.degree}</p>
                <p className="text-xs text-slate-400">{profileData.education.institution} ({profileData.education.year}) • GPA: {profileData.education.gpa}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Briefcase className="text-brand-violet shrink-0 mt-0.5" size={18} />
              <div>
                <p className="font-semibold text-white">Focus Areas</p>
                <p className="text-xs text-slate-400">{profileData.resume.focusAreas}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Sparkles className="text-brand-fuchsia shrink-0 mt-0.5" size={18} />
              <div>
                <p className="font-semibold text-white">Verified Qualifications</p>
                <p className="text-xs text-slate-400">{profileData.resume.verifiedQualifications}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={downloadHref}
              download={!profileData.resume.downloadUrl.startsWith('#') ? 'resume.pdf' : undefined}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-brand-violet to-brand-cyan text-white font-semibold text-sm hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all duration-300 cursor-pointer"
            >
              <Download size={16} />
              Download Full Resume PDF
            </a>
            <button
              type="button"
              onClick={() => {
                window.print();
              }}
              className="flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-semibold text-sm transition-all duration-200 cursor-pointer"
            >
              <ExternalLink size={16} />
              Print / Save Page
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
