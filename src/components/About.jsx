import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Brain, Code, Rocket, GraduationCap } from 'lucide-react';

const About = () => {
  const cards = [
    {
      index: "01",
      icon: <Rocket className="w-5 h-5 text-[#1E5F8A]" strokeWidth={1.6} />,
      title: "Founder & Creator",
      description: "Vision Verse: Built and managed a digital services platform offering websites, portfolios, resumes, and college project solutions."
    },
    {
      index: "02",
      icon: <Code className="w-5 h-5 text-[#1E5F8A]" strokeWidth={1.6} />,
      title: "Full-Stack Web Dev",
      description: "Building scalable, performant, and responsive web applications using modern full-stack architectures."
    },
    {
      index: "03",
      icon: <Brain className="w-5 h-5 text-[#1E5F8A]" strokeWidth={1.6} />,
      title: "AI Integration & ML",
      description: "Leveraging LLMs, NLP pipelines, and prompt engineering to create intelligent, automated systems."
    },
    {
      index: "04",
      icon: <GraduationCap className="w-5 h-5 text-[#1E5F8A]" strokeWidth={1.6} />,
      title: "Student Mentorship",
      description: "Guiding engineering peers through source code architectures, project deployment, and interview viva readiness."
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#EFE9DD]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Asymmetric Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-8 lg:gap-14 pb-14 border-b border-[#CFC6B6]"
        >
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#1E5F8A] block">
              01 &mdash; About
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-[-0.02em] leading-[1.08] text-[#1A2B38]">
              About <em className="italic font-normal">Me</em>
            </h2>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#3B5263] pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#1E5F8A]" />
              <span>Based in Hyderabad, India</span>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-6">
            <p className="text-lg sm:text-xl text-[#415666] leading-relaxed font-normal">
              I am a B.Tech Engineering student and the <strong className="font-semibold text-[#1A2B38]">Founder of Vision Verse 24</strong>.
              My journey bridges full-stack engineering with frontier AI innovations. Through Vision Verse 24, I actively mentor students,
              craft tailored digital platforms, and help emerging developers turn conceptual ideas into deployed, production-grade applications.
            </p>
          </div>
        </motion.div>

        {/* Architectural Hairline Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 border-x border-b border-[#CFC6B6] divide-y md:divide-y-0 md:divide-x divide-[#CFC6B6] bg-[#F9FBFD]">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="p-7 sm:p-8 flex flex-col justify-between hover:bg-[#EAF3F8] transition-colors duration-200 group md:border-b lg:border-b-0 border-[#CFC6B6] last:border-b-0"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs text-[#607585]">{card.index}</span>
                  <div className="w-9 h-9 border border-[#B9D0DE] bg-[#E4EFF5] flex items-center justify-center group-hover:border-[#1E5F8A] transition-colors">
                    {card.icon}
                  </div>
                </div>
                <h3 className="font-display text-2xl font-medium text-[#1A2B38] mb-3 group-hover:text-[#1E5F8A] transition-colors">
                  {card.title}
                </h3>
                <p className="text-[#415666] text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
