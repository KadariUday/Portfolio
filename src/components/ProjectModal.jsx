import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Cpu,
  Layers,
  UserCheck,
  BookOpen,
  ArrowRight,
  Star
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const ProjectModal = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1D3547]/60 backdrop-blur-[2px] cursor-pointer"
          />

          {/* Modal Container — Coastal Sky Case Study Sheet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 14 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-4xl bg-[#EAF2F7] border border-[#9DB8CA] shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
          >
            {/* Header Bar */}
            <div className="px-6 sm:px-8 pt-7 pb-5 border-b border-[#C2D5E2] bg-[#F9FBFD] flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {project.badge && (
                    <span className="px-2.5 py-0.5 bg-[#E4EFF5] border border-[#B5CDDC] text-[#1E5F8A] text-[11px] font-mono font-medium">
                      {project.badge}
                    </span>
                  )}
                  {project.isLive && (
                    <span className="px-2.5 py-0.5 bg-[#DCECE3] border border-[#B1D0BF] text-[#2A6248] text-[11px] font-mono inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2A6248]" />
                      Live Deployment
                    </span>
                  )}
                  {project.stars > 0 && (
                    <span className="px-2 py-0.5 bg-[#EAF2F7] border border-[#C2D5E2] text-[#415666] text-[11px] font-mono inline-flex items-center gap-1">
                      <Star className="w-3 h-3 fill-[#1E5F8A] text-[#1E5F8A]" />
                      {project.stars}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-normal text-[#1A2B38] tracking-tight leading-tight">
                  {project.displayName || project.name}
                </h3>
                <p className="text-[#415666] text-sm sm:text-base mt-2 leading-relaxed max-w-2xl">
                  {project.tagline || project.description}
                </p>
              </div>

              <button
                onClick={onClose}
                className="p-2 border border-[#C2D5E2] hover:border-[#1D3547] text-[#415666] hover:text-[#1A2B38] bg-[#EAF2F7] transition-colors shrink-0 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-[#415666] text-sm sm:text-base leading-relaxed">

              {/* Problem & Solution */}
              <div className="grid md:grid-cols-2 border border-[#C2D5E2] divide-y md:divide-y-0 md:divide-x divide-[#C2D5E2] bg-[#F9FBFD]">
                <div className="p-6">
                  <div className="flex items-center gap-2 text-[#1E5F8A] font-mono text-[11px] uppercase tracking-wider mb-2.5 font-medium">
                    <AlertCircle className="w-4 h-4" />
                    <span>The Problem</span>
                  </div>
                  <p className="text-[#1F3443] text-sm leading-relaxed">
                    {project.problem || 'Addressing real-world workflow inefficiencies and technical gaps.'}
                  </p>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-[#2A6248] font-mono text-[11px] uppercase tracking-wider mb-2.5 font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>The Solution</span>
                  </div>
                  <p className="text-[#1F3443] text-sm leading-relaxed">
                    {project.solution || project.description}
                  </p>
                </div>
              </div>

              {/* Key Features */}
              {project.keyFeatures && project.keyFeatures.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#1A2B38] mb-3.5 flex items-center gap-2 font-medium">
                    <Sparkles className="w-4 h-4 text-[#1E5F8A]" />
                    <span>Key Technical Features</span>
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {project.keyFeatures.map((feat, i) => (
                      <div key={i} className="p-3.5 bg-[#F9FBFD] border border-[#C2D5E2] flex items-start gap-2.5 text-xs sm:text-sm text-[#1F3443]">
                        <CheckCircle2 className="w-4 h-4 text-[#2A6248] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* System Architecture */}
              {project.architecture && project.architecture.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#1A2B38] mb-3.5 flex items-center gap-2 font-medium">
                    <Cpu className="w-4 h-4 text-[#1E5F8A]" />
                    <span>System Architecture &amp; Data Flow</span>
                  </h4>
                  <div className="p-5 bg-[#EFE9DD] border border-[#CFC6B6]">
                    <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5">
                      {project.architecture.map((node, i) => (
                        <React.Fragment key={i}>
                          <div className="flex-1 p-3.5 bg-[#F9FBFD] border border-[#C2D5E2] text-center">
                            <span className="text-[11px] font-mono text-[#1E5F8A] font-medium block mb-1">
                              {node.step}
                            </span>
                            <span className="text-[11px] text-[#415666] leading-snug block">
                              {node.detail}
                            </span>
                          </div>
                          {i < project.architecture.length - 1 && (
                            <div className="hidden md:flex justify-center shrink-0">
                              <ArrowRight className="w-4 h-4 text-[#607585]" />
                            </div>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Role */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#1A2B38] mb-2.5 flex items-center gap-2 font-medium">
                  <UserCheck className="w-4 h-4 text-[#1E5F8A]" />
                  <span>My Contribution &amp; Role</span>
                </h4>
                <div className="p-4 bg-[#F9FBFD] border border-[#C2D5E2] text-sm text-[#1F3443]">
                  {project.myRole || 'Designed, developed, and deployed the application architecture.'}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#1A2B38] mb-3 flex items-center gap-2 font-medium">
                  <Layers className="w-4 h-4 text-[#1E5F8A]" />
                  <span>Technology Stack</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies?.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-[#F9FBFD] border border-[#C2D5E2] text-xs font-mono text-[#1F3443]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Engineering Takeaway */}
              {project.learning && (
                <div className="p-5 bg-[#D9EAF4] border-l-2 border-[#1E5F8A] flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-[#1E5F8A] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-mono uppercase tracking-wider text-[#1A2B38] font-medium mb-1">
                      Engineering Takeaway
                    </h5>
                    <p className="text-xs sm:text-sm text-[#1F3443] leading-relaxed">
                      {project.learning}
                    </p>
                  </div>
                </div>
              )}

            </div>

            {/* Footer Actions */}
            <div className="px-6 sm:px-8 py-5 border-t border-[#C2D5E2] bg-[#F9FBFD] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs font-mono text-[#607585]">
                Source: <span className="text-[#1A2B38]">KadariUday/{project.repoName}</span>
              </div>

              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#EAF2F7] hover:bg-[#D9EAF4] border border-[#9DB8CA] text-[#1A2B38] text-xs font-mono font-medium inline-flex items-center gap-2 transition-colors"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span>View Source Code</span>
                  </a>
                )}

                {project.isLive && project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#1D3547] hover:bg-[#1E5F8A] text-[#F4F8FB] text-xs font-mono font-medium inline-flex items-center gap-2 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
