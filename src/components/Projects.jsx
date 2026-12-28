import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Search,
  Sparkles,
  Layers,
  Code2,
  ArrowUpRight,
  Info,
  Filter,
  RefreshCw,
  ShieldCheck,
  Brain,
  Compass,
  Activity,
  HeartPulse,
  CloudSun,
  Users
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { PROJECT_CATEGORIES, TECH_FILTERS, PROJECTS_DATA } from '../data/projectsData.js';
import { fetchProjectsWithGitHub, isExcludedRepo } from '../lib/github.js';
import ProjectModal from './ProjectModal';

gsap.registerPlugin(ScrollTrigger);

// Monochrome editorial icons matched to project domain (zero neon)
const getProjectIcon = (project) => {
  const text = `${project.repoName} ${project.displayName} ${project.categories?.join(' ')}`.toLowerCase();
  const base = "w-5 h-5 text-[#1A2B38] group-hover:text-[#1E5F8A] transition-colors";
  if (text.includes('phish') || text.includes('security') || text.includes('privacy')) return <ShieldCheck className={base} strokeWidth={1.6} />;
  if (text.includes('career') || text.includes('forge') || text.includes('compass')) return <Compass className={base} strokeWidth={1.6} />;
  if (text.includes('aura') || text.includes('health') || text.includes('medimap')) return <Activity className={base} strokeWidth={1.6} />;
  if (text.includes('diabet') || text.includes('insulin')) return <HeartPulse className={base} strokeWidth={1.6} />;
  if (text.includes('weather') || text.includes('lumina')) return <CloudSun className={base} strokeWidth={1.6} />;
  if (text.includes('attendance') || text.includes('student') || text.includes('docu')) return <Users className={base} strokeWidth={1.6} />;
  if (text.includes('libmaster') || text.includes('library')) return <Layers className={base} strokeWidth={1.6} />;
  if (text.includes('prompt') || text.includes('agent') || text.includes('ai')) return <Brain className={base} strokeWidth={1.6} />;
  if (text.includes('jewel') || text.includes('e-commerce') || text.includes('sr-')) return <Sparkles className={base} strokeWidth={1.6} />;
  return <Code2 className={base} strokeWidth={1.6} />;
};

const Projects = () => {
  const headerRef = useRef(null);
  const [projects, setProjects] = useState(PROJECTS_DATA);
  const [isLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTech, setSelectedTech] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [stats, setStats] = useState({
    totalCount: PROJECTS_DATA.length,
    liveCount: PROJECTS_DATA.filter(p => p.isLive).length
  });

  // Fetch and sync live GitHub metadata on mount
  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      const res = await fetchProjectsWithGitHub();
      if (isMounted && res && res.projects) {
        const cleanProjects = res.projects.filter(p => !isExcludedRepo(p.repoName) && !isExcludedRepo(p.displayName) && !isExcludedRepo(p.name));
        setProjects(cleanProjects);
        setStats({
          totalCount: cleanProjects.length,
          liveCount: cleanProjects.filter(p => p.isLive).length
        });
      }
    }
    loadData();
    return () => { isMounted = false; };
  }, []);

  // Subtle GSAP Entrance
  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 88%',
          }
        }
      );
    }
  }, []);

  // Filter and search logic
  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      if (isExcludedRepo(project.repoName) || isExcludedRepo(project.displayName) || isExcludedRepo(project.name)) {
        return false;
      }

      if (selectedCategory === 'Featured' && !project.featured) return false;
      if (selectedCategory !== 'All' && selectedCategory !== 'Featured') {
        const matchesCategory = project.categories?.some(c => c.toLowerCase() === selectedCategory.toLowerCase());
        if (!matchesCategory) return false;
      }

      if (selectedTech !== 'All') {
        const matchesTech = project.technologies?.some(t => t.toLowerCase().includes(selectedTech.toLowerCase()));
        if (!matchesTech) return false;
      }

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const inName = (project.displayName || project.name || '').toLowerCase().includes(query);
        const inTagline = (project.tagline || '').toLowerCase().includes(query);
        const inDesc = (project.description || '').toLowerCase().includes(query);
        const inTech = project.technologies?.some(t => t.toLowerCase().includes(query));
        const inProblem = (project.problem || '').toLowerCase().includes(query);
        const inCategories = project.categories?.some(c => c.toLowerCase().includes(query));
        return inName || inTagline || inDesc || inTech || inProblem || inCategories;
      }

      return true;
    });
  }, [projects, selectedCategory, selectedTech, searchQuery]);

  const handleOpenDetails = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="py-20 lg:py-28 bg-[#EAF2F7] border-b border-[#C2D5E2]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Editorial Section Header */}
        <div ref={headerRef} className="mb-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 border-b border-[#C2D5E2]">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#1E5F8A] block mb-4">
                04 &mdash; Engineering Portfolio
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.02em] leading-[1.06] text-[#1A2B38]">
                Featured <em className="italic font-normal">Projects</em>
              </h2>
            </div>

            <p className="lg:col-span-5 text-[#3B5263] text-base sm:text-lg leading-relaxed">
              A comprehensive showcase of production-ready AI systems, full-stack platforms, healthcare models, and software architectures.
            </p>
          </div>

          {/* Architectural Summary Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 border-b border-x border-[#C2D5E2] divide-y md:divide-y-0 md:divide-x divide-[#C2D5E2] bg-[#F9FBFD]">
            <div className="p-5 sm:p-6">
              <span className="font-display text-3xl sm:text-4xl font-medium text-[#1A2B38] block">
                {stats.totalCount}+
              </span>
              <span className="block text-[11px] font-mono text-[#607585] uppercase tracking-wider mt-1">
                Repositories
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <span className="font-display text-3xl sm:text-4xl font-medium text-[#2A6248] block">
                {stats.liveCount}
              </span>
              <span className="block text-[11px] font-mono text-[#607585] uppercase tracking-wider mt-1">
                Live Deployments
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <span className="font-display text-3xl sm:text-4xl font-medium text-[#1E5F8A] block">
                AI &amp; ML
              </span>
              <span className="block text-[11px] font-mono text-[#607585] uppercase tracking-wider mt-1">
                Specialization
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <span className="font-display text-3xl sm:text-4xl font-medium text-[#1A2B38] block">
                100%
              </span>
              <span className="block text-[11px] font-mono text-[#607585] uppercase tracking-wider mt-1">
                Open Source
              </span>
            </div>
          </div>
        </div>

        {/* Search & Filtering Bar */}
        <div className="mb-10 space-y-5">
          {/* Search Input */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#607585]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by name, technology (FastAPI, React, Python, NLP), or domain..."
              className="w-full bg-[#F9FBFD] border border-[#B5CDDC] pl-11 pr-16 py-3 text-sm text-[#1A2B38] placeholder-[#6E8494] focus:outline-none focus:border-[#1E5F8A] focus:bg-[#FFFFFF] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-mono text-[#415666] hover:text-[#1A2B38] px-2 py-1 border border-[#C2D5E2] bg-[#EAF2F7] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 text-xs font-mono transition-colors cursor-pointer border ${
                  selectedCategory === category
                    ? 'bg-[#1D3547] text-[#F4F8FB] border-[#1D3547]'
                    : 'bg-[#F9FBFD] border-[#C2D5E2] text-[#415666] hover:border-[#1E5F8A] hover:text-[#1A2B38]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Tech Quick Tag Filters */}
          <div className="flex items-center gap-2 flex-wrap text-xs font-mono pt-1">
            <span className="flex items-center gap-1.5 text-[#607585] mr-1">
              <Filter className="w-3 h-3" /> Tech:
            </span>
            {TECH_FILTERS.map((tech) => (
              <button
                key={tech}
                onClick={() => setSelectedTech(tech)}
                className={`px-2 py-0.5 border-b text-[11px] transition-colors cursor-pointer ${
                  selectedTech === tech
                    ? 'border-[#1E5F8A] text-[#1E5F8A] font-medium'
                    : 'border-transparent text-[#607585] hover:text-[#1A2B38] hover:border-[#9DB8CA]'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>

          {/* Count & Reset Bar */}
          <div className="flex items-center justify-between text-xs font-mono text-[#607585] pt-4 border-t border-[#C2D5E2]">
            <span>
              Showing <strong className="text-[#1A2B38] font-medium">{filteredProjects.length}</strong> of {projects.length} projects
            </span>
            {(selectedCategory !== 'All' || selectedTech !== 'All' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedTech('All');
                  setSearchQuery('');
                }}
                className="text-[#1E5F8A] hover:underline flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" /> Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="p-7 bg-[#F9FBFD] border border-[#C2D5E2] animate-pulse h-80 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-10 h-10 bg-[#D9EAF4]" />
                  <div className="h-6 bg-[#D9EAF4] w-3/4" />
                  <div className="h-4 bg-[#D9EAF4] w-full" />
                  <div className="h-4 bg-[#D9EAF4] w-2/3" />
                </div>
                <div className="h-9 bg-[#D9EAF4] w-full" />
              </div>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-20 bg-[#F9FBFD] border border-[#C2D5E2] max-w-xl mx-auto p-10">
            <Info className="w-8 h-8 text-[#1E5F8A] mx-auto mb-4" strokeWidth={1.6} />
            <h3 className="font-display text-2xl font-medium text-[#1A2B38] mb-2">
              No Projects Match Your Search
            </h3>
            <p className="text-[#415666] text-sm mb-6">
              Try searching for a different skill (like Python, React, FastAPI) or reset your filter criteria.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedTech('All');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 bg-[#1D3547] text-[#F4F8FB] hover:bg-[#1E5F8A] text-xs font-mono transition-colors cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id || idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: (idx % 6) * 0.05 }}
                className="group bg-[#F9FBFD] border border-[#C2D5E2] hover:border-[#1E5F8A] transition-colors duration-200 p-7 flex flex-col justify-between"
              >
                <div>
                  {/* Card Top Meta */}
                  <div className="flex items-start justify-between gap-3 mb-6">
                    <div className="w-10 h-10 bg-[#E4EFF5] border border-[#B9D0DE] flex items-center justify-center group-hover:border-[#1E5F8A] transition-colors shrink-0">
                      {getProjectIcon(project)}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 justify-end">
                      {project.isLive && (
                        <span className="px-2 py-0.5 bg-[#DCECE3] border border-[#B1D0BF] text-[#2A6248] text-[10px] font-mono inline-flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#2A6248]" />
                          Live
                        </span>
                      )}
                      {project.badge && (
                        <span className="px-2 py-0.5 bg-[#EAF2F7] border border-[#C2D5E2] text-[#415666] text-[10px] font-mono">
                          {project.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Project Title */}
                  <h3 className="font-display text-2xl font-medium text-[#1A2B38] mb-3 group-hover:text-[#1E5F8A] transition-colors leading-snug">
                    {project.displayName || project.name}
                  </h3>

                  {/* Tagline */}
                  <p className="text-[#415666] text-sm leading-relaxed mb-6 line-clamp-3">
                    {project.tagline || project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-7">
                    {project.technologies?.slice(0, 4).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 bg-[#EAF2F7] border border-[#C2D5E2] text-[11px] font-mono text-[#3B5263]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies && project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 text-[11px] font-mono text-[#607585]">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-4 border-t border-[#C2D5E2] flex items-center justify-between gap-2 mt-auto">
                  <button
                    onClick={() => handleOpenDetails(project)}
                    className="flex-1 py-2.5 px-4 bg-[#EAF2F7] hover:bg-[#1D3547] border border-[#B9D0DE] hover:border-[#1D3547] text-[#1A2B38] hover:text-[#F4F8FB] text-xs font-mono font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-[#EAF2F7] hover:bg-[#D9EAF4] border border-[#B9D0DE] hover:border-[#1D3547] text-[#415666] hover:text-[#1A2B38] transition-colors"
                      aria-label="GitHub Repository"
                      title="View GitHub Repository"
                    >
                      <FaGithub className="w-4 h-4" />
                    </a>
                  )}

                  {project.isLive && project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-[#DCECE3] hover:bg-[#2A6248] border border-[#B1D0BF] hover:border-[#2A6248] text-[#2A6248] hover:text-[#F4F8FB] transition-colors"
                      aria-label="Live Demo"
                      title="Open Live Deployment"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Bottom GitHub Profile Callout */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 p-8 sm:p-12 bg-[#D9EAF4] border border-[#B0CADB] flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="max-w-xl space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#566F80]">
              <FaGithub className="w-4 h-4 text-[#1A2B38]" />
              <span>Open Source Archive</span>
            </div>
            <h3 className="font-display text-3xl font-normal text-[#1A2B38] leading-snug">
              Want to inspect more code and experiments?
            </h3>
            <p className="text-[#3B5263] text-sm sm:text-base leading-relaxed">
              Explore all 21+ open-source repositories, architectural prototypes, and scripts directly on my GitHub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://github.com/KadariUday"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-[#1D3547] text-[#F4F8FB] hover:bg-[#1E5F8A] transition-colors text-xs font-mono font-medium inline-flex items-center gap-2"
            >
              <FaGithub className="w-4 h-4" />
              <span>Explore GitHub Profile (@KadariUday)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="#contact"
              className="px-6 py-3.5 bg-[#F9FBFD] border border-[#9DB8CA] text-[#1A2B38] hover:border-[#1D3547] transition-colors text-xs font-mono font-medium"
            >
              Discuss a Project
            </a>
          </div>
        </motion.div>

      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};

export default Projects;
