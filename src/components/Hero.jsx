import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import heroImg from '../assets/profile.jpg';

const Hero = () => {
  const stats = [
    { value: "10+", label: "Live & AI Projects" },
    { value: "Founder", label: "Vision Verse 24" },
    { value: "Full-Stack", label: "React • Node • Python" },
    { value: "Active", label: "Student Mentorship" }
  ];

  return (
    <section
      id="home"
      className="relative bg-[#D9EAF4] pt-28 md:pt-36 pb-16 md:pb-24 border-b border-[#B5CDDC]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top Meta Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 md:mb-14 border-b border-[#B5CDDC] text-xs font-mono text-[#3B5263]"
        >
          <div className="inline-flex items-center gap-2.5 text-[#2A6248]">
            <span className="w-2 h-2 rounded-full bg-[#2A6248]" />
            <span>Available for Projects &amp; Roles</span>
          </div>

          <a
            href="#vision-verse"
            className="inline-flex items-center gap-1.5 text-[#3B5263] hover:text-[#1E5F8A] transition-colors"
          >
            <span>Founder &bull;</span>
            <span className="font-medium text-[#1A2B38] underline underline-offset-4 decoration-[#94B4C9] hover:decoration-[#1E5F8A]">
              Vision Verse 24
            </span>
          </a>
        </motion.div>

        {/* Main Editorial Split */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Typography & Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-7 pt-1"
          >
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.16em] text-[#1E5F8A]">
              Full-Stack Software Engineer &amp; AI Innovator
            </p>

            <h1 className="font-display text-5xl sm:text-7xl xl:text-[5.5rem] font-normal tracking-[-0.025em] leading-[1.02] text-[#1A2B38]">
              Kadari <em className="italic font-normal text-[#1E5F8A]">Uday</em>
            </h1>

            <p className="text-[#3B5263] text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl font-normal">
              I engineer high-performance web applications, modern full-stack systems, and practical AI integrations.
              As the <strong className="font-semibold text-[#1A2B38]">Founder of Vision Verse 24</strong>, I deliver tailored digital platforms, mentor engineering peers, and turn complex ideas into production-ready software.
            </p>

            {/* Clean Architectural Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#projects"
                className="px-7 py-3.5 bg-[#1D3547] text-[#F4F8FB] hover:bg-[#1E5F8A] transition-colors duration-200 text-sm font-medium inline-flex items-center gap-2.5 group"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href="#contact"
                className="px-7 py-3.5 bg-[#F9FBFD] border border-[#9DB8CA] text-[#1A2B38] hover:border-[#1D3547] hover:bg-[#EFE9DD] transition-colors duration-200 text-sm font-medium inline-flex items-center gap-2"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="w-4 h-4 text-[#1E5F8A]" />
              </a>

              <a
                href="#vision-verse"
                className="px-2 py-2 text-sm font-medium text-[#3B5263] hover:text-[#1E5F8A] transition-colors underline underline-offset-8 decoration-[#94B4C9] hover:decoration-[#1E5F8A]"
              >
                Vision Verse 24
              </a>
            </div>
          </motion.div>

          {/* Right Column: Editorial Framed Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:pl-6"
          >
            <figure className="max-w-sm lg:max-w-none mx-auto">
              <div className="relative bg-[#F9FBFD] border border-[#B5CDDC] p-3 sm:p-4">
                <div className="relative w-full aspect-[4/5] bg-[#EAE4D9] overflow-hidden">
                  <img
                    src={heroImg}
                    alt="Kadari Uday"
                    className="w-full h-full object-cover object-top mix-blend-multiply contrast-[1.04]"
                  />
                </div>
              </div>

              <figcaption className="mt-4 flex items-start justify-between gap-4 border-t border-[#B5CDDC] pt-3.5">
                <div>
                  <div className="font-display text-lg font-medium text-[#1A2B38] leading-snug">
                    Kadari Uday
                  </div>
                  <div className="text-xs font-mono text-[#566F80] mt-0.5">
                    B.Tech Engineering &bull; Founder
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 text-[11px] font-mono text-[#3B5263] text-right">
                  <span>AI Integration</span>
                  <span className="text-[#1E5F8A]">Vision Verse 24</span>
                </div>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Hairline-Ruled Key Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-16 md:mt-20 pt-8 border-t border-[#B5CDDC] grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((item, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="font-display text-2xl sm:text-3xl font-medium text-[#1A2B38] tracking-tight">
                {item.value}
              </div>
              <div className="text-xs font-mono text-[#566F80]">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
