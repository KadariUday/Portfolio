import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Vision Verse', href: '#vision-verse', highlight: true },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#D9EAF4]/95 backdrop-blur-sm border-b border-[#B5CDDC] py-4'
          : 'bg-[#D9EAF4]/85 border-b border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex justify-between items-center">
        {/* Clean Editorial Wordmark preserving <Uday.ai /> identity without neon */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="w-2 h-2 rounded-full bg-[#1E5F8A] shrink-0" />
          <span className="font-mono text-base sm:text-lg font-medium tracking-tight text-[#1A2B38]">
            <span className="text-[#566F80] group-hover:text-[#1E5F8A] transition-colors">&lt;</span>
            <span className="font-semibold text-[#1A2B38]">Uday</span>
            <span className="text-[#1E5F8A]">.ai</span>
            <span className="text-[#566F80] group-hover:text-[#1E5F8A] transition-colors">&nbsp;/&gt;</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors editorial-link ${
                link.highlight
                  ? 'text-[#1E5F8A] hover:text-[#16496B]'
                  : 'text-[#3B5263] hover:text-[#1A2B38]'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="px-5 py-2.5 bg-[#1D3547] text-[#F4F8FB] hover:bg-[#1E5F8A] transition-colors duration-200 text-sm font-medium tracking-tight"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden p-2 -mr-2 text-[#1A2B38] hover:text-[#1E5F8A] transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 w-full bg-[#D9EAF4] border-b border-[#B5CDDC] py-6 px-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-base font-medium py-1.5 border-b border-[#B5CDDC]/60 last:border-0 transition-colors ${
                  link.highlight ? 'text-[#1E5F8A]' : 'text-[#1A2B38] hover:text-[#1E5F8A]'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 py-3 text-center bg-[#1D3547] text-[#F4F8FB] hover:bg-[#1E5F8A] transition-colors text-sm font-medium"
            >
              Hire Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
