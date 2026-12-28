import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Mail,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Zap,
  Clock,
  ArrowRight,
  Lock
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'Website / App Development',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const recipientEmail = "kadariudaycl@gmail.com";

  const categories = [
    "Website / App Development",
    "Vision Verse 24 Guidance",
    "AI / ML Project Consultation",
    "Freelance / Hiring",
    "Other Inquiry"
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(recipientEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          category: formData.category,
          message: formData.message,
          _subject: `⚡ Urgent Portfolio Inquiry from ${formData.name} [${formData.category}]`,
          _replyto: formData.email,
          _captcha: "false",
          _template: "table",
          _autoresponse: `Hi ${formData.name},\n\nThank you for reaching out to Kadari Uday! Your message regarding "${formData.category}" has been received immediately.\n\nI review all messages promptly and will get back to you shortly.\n\nIn the meantime, feel free to explore Vision Verse 24:\n• YouTube: https://www.youtube.com/@VisionVerse-2233\n• Instagram: https://www.instagram.com/vision_verse24/\n• GitHub: https://github.com/KadariUday\n\nBest regards,\nKadari Uday\nFounder, Vision Verse 24\nDirect Email: ${recipientEmail}`
        })
      });

      const data = await response.json();

      if (response.ok && (data.success === "true" || data.success === true || response.status === 200)) {
        setStatus({
          type: 'success',
          message: `Your message has been sent immediately to ${recipientEmail}! An automated confirmation has also been dispatched to ${formData.email}.`
        });
        setFormData({
          name: '',
          email: '',
          category: 'Website / App Development',
          message: ''
        });
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus({
        type: 'error',
        message: 'Direct transmission encountered an issue. You can click below to send directly using your email client.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const mailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(
    `Portfolio Inquiry: ${formData.category || 'General'} - ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nCategory: ${formData.category}\n\nMessage:\n${formData.message}`
  )}`;

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#EFE9DD] border-b border-[#CFC6B6]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">

        {/* Left Column: Direct Details */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5 space-y-7"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#1E5F8A] block mb-4">
              05 &mdash; Contact
            </span>

            <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-[#1A2B38] mb-4">
              Let&apos;s <em className="italic font-normal">Connect</em>
            </h2>

            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#2A6248] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#2A6248]" />
              <span>Available for New Projects &amp; Mentorship</span>
            </div>

            <p className="text-[#415666] text-base leading-relaxed">
              Have a question, web development requirement, AI project idea, or need student project guidance from <strong className="font-semibold text-[#1A2B38]">Vision Verse 24</strong>?
              Reach out below and I will get back to you promptly.
            </p>
          </div>

          {/* Fast Responder Note */}
          <div className="p-5 bg-[#E4EFF5] border-l-2 border-[#1E5F8A] flex items-start gap-3.5">
            <Zap className="w-4 h-4 text-[#1E5F8A] shrink-0 mt-1" />
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-mono font-medium uppercase tracking-wider text-[#1A2B38]">
                  Fast Responder
                </h4>
                <span className="px-1.5 py-0.5 text-[10px] font-mono bg-[#F9FBFD] text-[#1E5F8A]">
                  Instant Alert
                </span>
              </div>
              <p className="text-xs text-[#3B5263] mt-1 leading-relaxed">
                Emails are instantly delivered to <span className="text-[#1A2B38] font-mono font-medium">{recipientEmail}</span> with automated acknowledgment.
              </p>
            </div>
          </div>

          {/* Contact Directory List */}
          <div className="border-t border-[#CFC6B6] divide-y divide-[#CFC6B6]">
            {/* Direct Email + Copy */}
            <div className="py-4 flex items-center justify-between gap-3">
              <a
                href={`mailto:${recipientEmail}`}
                className="flex items-center gap-3.5 text-[#1A2B38] hover:text-[#1E5F8A] transition-colors flex-1 min-w-0 group"
              >
                <Mail className="w-4 h-4 text-[#1E5F8A] shrink-0" />
                <div className="min-w-0">
                  <span className="text-[11px] text-[#607585] font-mono block">
                    Primary Email (Direct Inbox)
                  </span>
                  <span className="text-sm font-mono font-medium truncate block">
                    {recipientEmail}
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3 py-1.5 bg-[#F9FBFD] hover:bg-[#FFFFFF] border border-[#B9D0DE] hover:border-[#1E5F8A] text-xs font-mono text-[#1A2B38] transition-colors inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                title="Copy Email"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#2A6248]" />
                    <span className="text-[#2A6248]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/vision_verse24/"
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 flex items-center gap-3.5 text-[#1A2B38] hover:text-[#1E5F8A] transition-colors group"
            >
              <FaInstagram className="w-4 h-4 text-[#415666] group-hover:text-[#1E5F8A] shrink-0" />
              <div className="min-w-0">
                <span className="text-[11px] text-[#607585] font-mono block">
                  Founder &bull; Vision Verse 24
                </span>
                <span className="text-sm font-mono font-medium truncate block">
                  @vision_verse24
                </span>
              </div>
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/@VisionVerse-2233"
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 flex items-center gap-3.5 text-[#1A2B38] hover:text-[#1E5F8A] transition-colors group"
            >
              <FaYoutube className="w-4 h-4 text-[#415666] group-hover:text-[#1E5F8A] shrink-0" />
              <div className="min-w-0">
                <span className="text-[11px] text-[#607585] font-mono block">
                  Vision Verse Channel
                </span>
                <span className="text-sm font-mono font-medium truncate block">
                  @VisionVerse-2233
                </span>
              </div>
            </a>

            {/* GitHub & LinkedIn */}
            <div className="pt-4 grid grid-cols-2 gap-3">
              <a
                href="https://github.com/KadariUday"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-[#F9FBFD] border border-[#C2D5E2] hover:border-[#1E5F8A] transition-colors flex items-center gap-3 group"
              >
                <FaGithub className="w-4 h-4 text-[#1A2B38] shrink-0" />
                <div className="min-w-0">
                  <span className="text-[10px] text-[#607585] font-mono block">GitHub</span>
                  <span className="text-xs font-medium text-[#1A2B38] group-hover:text-[#1E5F8A] truncate block">KadariUday</span>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/kadariuday"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-[#F9FBFD] border border-[#C2D5E2] hover:border-[#1E5F8A] transition-colors flex items-center gap-3 group"
              >
                <FaLinkedin className="w-4 h-4 text-[#1A2B38] shrink-0" />
                <div className="min-w-0">
                  <span className="text-[10px] text-[#607585] font-mono block">LinkedIn</span>
                  <span className="text-xs font-medium text-[#1A2B38] group-hover:text-[#1E5F8A] truncate block">kadariuday</span>
                </div>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Correspondence Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-7 bg-[#F9FBFD] border border-[#C2D5E2] p-7 sm:p-10"
        >
          <div className="mb-7 pb-5 border-b border-[#D5E3EC]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#1A2B38]">
                Send a Message
              </h3>
              <span className="text-xs font-mono text-[#607585] inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#1E5F8A]" />
                Instant Delivery
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#415666] mt-1.5">
              Fill in the form below and your details will be immediately emailed to <strong className="font-medium text-[#1A2B38] font-mono">{recipientEmail}</strong>.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {status.type === 'success' ? (
              <motion.div
                key="success-card"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="py-10 px-6 bg-[#DCECE3] border border-[#B1D0BF] text-center space-y-5"
              >
                <div className="w-12 h-12 rounded-full bg-[#2A6248] text-[#F4F8FB] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display text-2xl font-medium text-[#1A2B38] mb-2">
                    Message Dispatched Instantly
                  </h4>
                  <p className="text-sm text-[#1F3443] leading-relaxed max-w-md mx-auto">
                    {status.message}
                  </p>
                </div>
                <div className="p-4 bg-[#F9FBFD] border border-[#B1D0BF] text-xs font-mono text-[#415666] text-left space-y-1 max-w-md mx-auto">
                  <p>Destination: <span className="text-[#1A2B38] font-medium">{recipientEmail}</span></p>
                  <p>Status: <span className="text-[#2A6248] font-medium">Delivered with Auto-Responder</span></p>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus({ type: '', message: '' })}
                  className="px-6 py-2.5 bg-[#1D3547] text-[#F4F8FB] hover:bg-[#1E5F8A] text-xs font-mono transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="contact-form"
                onSubmit={handleSubmit}
                className="space-y-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-[11px] font-mono uppercase tracking-wider text-[#415666] mb-2">
                      Your Name <span className="text-[#1E5F8A]">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#EAF2F7] border border-[#B9D0DE] px-4 py-3 text-[#1A2B38] text-sm placeholder-[#6E8494] focus:outline-none focus:border-[#1E5F8A] focus:bg-[#FFFFFF] transition-colors"
                      placeholder="Enter your full name or company"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-[11px] font-mono uppercase tracking-wider text-[#415666] mb-2">
                      Your Email Address <span className="text-[#1E5F8A]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#EAF2F7] border border-[#B9D0DE] px-4 py-3 text-[#1A2B38] text-sm placeholder-[#6E8494] focus:outline-none focus:border-[#1E5F8A] focus:bg-[#FFFFFF] transition-colors font-mono"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="category" className="block text-[11px] font-mono uppercase tracking-wider text-[#415666] mb-2">
                    Inquiry Topic
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full bg-[#EAF2F7] border border-[#B9D0DE] px-4 py-3 text-[#1A2B38] text-sm focus:outline-none focus:border-[#1E5F8A] focus:bg-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    {categories.map((cat, i) => (
                      <option key={i} value={cat} className="bg-[#F9FBFD] text-[#1A2B38]">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-[11px] font-mono uppercase tracking-wider text-[#415666] mb-2">
                    Your Message / Requirements <span className="text-[#1E5F8A]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full bg-[#EAF2F7] border border-[#B9D0DE] px-4 py-3 text-[#1A2B38] text-sm placeholder-[#6E8494] focus:outline-none focus:border-[#1E5F8A] focus:bg-[#FFFFFF] transition-colors resize-none"
                    placeholder="Describe your project, website idea, feature specifications, or mentoring requirements..."
                  ></textarea>
                </div>

                {status.type === 'error' && (
                  <div className="p-4 bg-[#F5E4DE] border border-[#D4A99A] text-[#6E2C18] text-xs space-y-2.5">
                    <div className="flex items-start gap-2 font-medium">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{status.message}</span>
                    </div>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1D3547] text-[#F4F8FB] hover:bg-[#1E5F8A] font-mono transition-colors"
                    >
                      <span>Open in Mail App &amp; Send to {recipientEmail}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#1D3547] hover:bg-[#1E5F8A] text-[#F4F8FB] font-medium text-sm transition-colors flex items-center justify-center gap-2.5 group disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#F4F8FB]/30 border-t-[#F4F8FB] rounded-full animate-spin" />
                      <span>Sending to {recipientEmail}...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message Immediately</span>
                      <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-[#607585] font-mono flex items-center justify-center gap-1.5">
                  <Lock className="w-3 h-3" />
                  <span>Fast &amp; secure submission directly routed to {recipientEmail}</span>
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
