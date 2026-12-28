import React from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  Briefcase,
  FileText,
  GraduationCap,
  ArrowUpRight,
  CheckCircle2
} from 'lucide-react';
import { FaInstagram, FaYoutube } from 'react-icons/fa';

const VisionVerse = () => {
  const solutions = [
    {
      index: "01",
      icon: <Globe className="w-5 h-5 text-[#9FD0EA]" strokeWidth={1.6} />,
      title: "Websites",
      desc: "Fast, responsive, and modern websites tailored for businesses and ideas."
    },
    {
      index: "02",
      icon: <Briefcase className="w-5 h-5 text-[#9FD0EA]" strokeWidth={1.6} />,
      title: "Portfolios",
      desc: "Interactive developer portfolios that effectively showcase skills and projects."
    },
    {
      index: "03",
      icon: <FileText className="w-5 h-5 text-[#9FD0EA]" strokeWidth={1.6} />,
      title: "Web Resumes",
      desc: "Professional digital resumes designed to make a strong impression on recruiters."
    },
    {
      index: "04",
      icon: <GraduationCap className="w-5 h-5 text-[#9FD0EA]" strokeWidth={1.6} />,
      title: "College Projects",
      desc: "End-to-end academic project solutions with clean code, architecture, and documentation."
    }
  ];

  return (
    <section id="vision-verse" className="py-20 lg:py-28 bg-[#1D3547] text-[#F0F5F8]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Deep Coastal Slate Blue Feature Band */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#F0F5F8]/15">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#9FD0EA] block mb-4">
                02 &mdash; Founder &amp; Creator
              </span>

              <h2 className="font-display text-4xl sm:text-6xl font-normal tracking-[-0.02em] leading-[1.04] text-[#F4F8FB] mb-5">
                Vision <em className="italic font-normal text-[#9FD0EA]">Verse</em>
              </h2>

              <p className="text-[#C8D8E3] text-base sm:text-lg leading-relaxed">
                Built and managed a digital services platform offering websites, portfolios, resumes, and college project solutions.
              </p>
            </div>

            {/* Social Handles */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://www.instagram.com/vision_verse24/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-[#F4F8FB] text-[#1D3547] hover:bg-[#9FD0EA] transition-colors text-xs font-mono font-medium inline-flex items-center gap-2"
              >
                <FaInstagram className="w-4 h-4" />
                <span>@vision_verse24</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://www.youtube.com/@VisionVerse-2233"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 border border-[#F0F5F8]/30 text-[#F4F8FB] hover:border-[#9FD0EA] hover:text-[#9FD0EA] transition-colors text-xs font-mono font-medium inline-flex items-center gap-2"
              >
                <FaYoutube className="w-4 h-4" />
                <span>YouTube</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 4-Column Architectural Solution Ledger */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-b border-x border-[#F0F5F8]/15 divide-y sm:divide-y-0 sm:divide-x divide-[#F0F5F8]/15">
            {solutions.map((item, idx) => (
              <div
                key={idx}
                className="p-7 sm:p-8 flex flex-col justify-between hover:bg-[#F4F8FB]/[0.06] transition-colors duration-200 group sm:border-b lg:border-b-0 border-[#F0F5F8]/15 last:border-b-0"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-xs text-[#9BB4C4]">{item.index}</span>
                    <div className="w-9 h-9 border border-[#F0F5F8]/20 flex items-center justify-center group-hover:border-[#9FD0EA]/60 transition-colors">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#F4F8FB] mb-3 group-hover:text-[#9FD0EA] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[#C2D3DF] text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#F0F5F8]/12 flex items-center gap-2 text-[11px] font-mono text-[#A6BDCB]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#9FD0EA] shrink-0" />
                  <span>Student &amp; Business Ready</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VisionVerse;
