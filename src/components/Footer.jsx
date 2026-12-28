import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa';
import { Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 bg-[#D9EAF4]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="text-[#1A2B38] text-sm font-medium">
            &copy; {new Date().getFullYear()} Kadari Uday. All rights reserved.
          </p>
          <p className="text-[#566F80] text-xs font-mono">
            Founder &bull; Vision Verse 24
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="mailto:kadariudaycl@gmail.com"
            className="w-9 h-9 bg-[#F9FBFD] border border-[#B0CADB] hover:border-[#1D3547] hover:bg-[#1D3547] text-[#415666] hover:text-[#F4F8FB] transition-colors flex items-center justify-center text-sm"
            title="Email: kadariudaycl@gmail.com"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="https://www.instagram.com/vision_verse24/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 bg-[#F9FBFD] border border-[#B0CADB] hover:border-[#1D3547] hover:bg-[#1D3547] text-[#415666] hover:text-[#F4F8FB] transition-colors flex items-center justify-center text-sm"
            title="Vision Verse Instagram"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.youtube.com/@VisionVerse-2233"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 bg-[#F9FBFD] border border-[#B0CADB] hover:border-[#1D3547] hover:bg-[#1D3547] text-[#415666] hover:text-[#F4F8FB] transition-colors flex items-center justify-center text-sm"
            title="Vision Verse YouTube"
            aria-label="YouTube"
          >
            <FaYoutube />
          </a>
          <a
            href="https://github.com/KadariUday"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 bg-[#F9FBFD] border border-[#B0CADB] hover:border-[#1D3547] hover:bg-[#1D3547] text-[#415666] hover:text-[#F4F8FB] transition-colors flex items-center justify-center text-sm"
            title="GitHub"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/kadariuday"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 bg-[#F9FBFD] border border-[#B0CADB] hover:border-[#1D3547] hover:bg-[#1D3547] text-[#415666] hover:text-[#F4F8FB] transition-colors flex items-center justify-center text-sm"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-[#566F80] font-mono">
          <span>Crafted with</span>
          <span className="text-[#1E5F8A]">&hearts;</span>
          <span>&amp; Modern AI</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
