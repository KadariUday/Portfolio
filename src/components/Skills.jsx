import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      index: "01",
      title: "Frontend",
      skills: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"]
    },
    {
      index: "02",
      title: "Backend & APIs",
      skills: ["Node.js", "Python", "FastAPI", "PHP", "Java"]
    },
    {
      index: "03",
      title: "Emerging Tech",
      skills: ["LLM Integrations", "Prompt Engineering", "NLP", "Machine Learning Concepts"]
    },
    {
      index: "04",
      title: "Tools & Deployment",
      skills: ["Git", "GitHub", "Vercel", "Render", "Postman"]
    },
    {
      index: "05",
      title: "Vibe Coding",
      skills: ["Bolt", "Lovable", "Replit", "Z0", "v0", "Windsurf", "Antigravity", "Cursor", "Claude Code", "Gemini CLI"]
    },
    {
      index: "06",
      title: "Gen AI Tools",
      skills: ["ChatGPT", "Gemini", "Perplexity", "Sora", "GitHub Copilot"]
    }
  ];

  return (
    <section id="skills" className="py-20 lg:py-28 bg-[#D9EAF4] border-b border-[#B5CDDC]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#1E5F8A] block mb-4">
              03 &mdash; Capabilities
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-[#1A2B38]">
              Technical <em className="italic font-normal">Arsenal</em>
            </h2>
          </div>
          <p className="text-[#3B5263] text-base max-w-md">
            Tools and technologies I use to build things.
          </p>
        </motion.div>

        {/* Swiss Directory / Ledger Rows */}
        <div className="border-t border-[#ABC6D8]">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="grid md:grid-cols-12 gap-4 md:gap-8 py-7 border-b border-[#ABC6D8] items-baseline"
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#566F80]">{category.index}</span>
                <h3 className="font-display text-2xl font-medium text-[#1A2B38]">
                  {category.title}
                </h3>
              </div>

              <div className="md:col-span-8 flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1.5 bg-[#F9FBFD] border border-[#B5CDDC] text-xs sm:text-sm font-mono text-[#1F3443] hover:border-[#1E5F8A] hover:text-[#1E5F8A] transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
