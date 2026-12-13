/* eslint-disable react/prop-types */
/* eslint-disable react/jsx-no-comment-textnodes */
import { useState, useMemo } from "react";
import { myProjects } from "../constants";
import { motion, AnimatePresence } from "motion/react";
import Crafts from "../components/Crafts";

/* -------------------- Domain Configuration & Resolver -------------------- */
const DOMAINS = [
  "All",
  "Cybersecurity & NetSec",
  "Cloud & DevOps",
  "Full-Stack SaaS",
  "AI & Machine Learning",
  "Interactive 3D & UI",
  "IoT & Smart Systems",
];

// Automatically maps your existing projects by title if `project.domain` is not yet set in constants
const resolveProjectDomain = (project) => {
  if (project.domain) return project.domain;

  const title = project.title.toLowerCase();

  if (
    title.includes("wirehook") ||
    title.includes("vigilai") ||
    title.includes("injekt") ||
    title.includes("ciphervault")
  ) {
    return "Cybersecurity & NetSec";
  }

  if (
    title.includes("terraform") ||
    title.includes("kafka") ||
    title.includes("enterprise-grade api") ||
    title.includes("devops")
  ) {
    return "Cloud & DevOps";
  }

  if (
    title.includes("everglow") ||
    title.includes("aquasafari") ||
    title.includes("travel planner") ||
    title.includes("cinescope")
  ) {
    return "Full-Stack SaaS";
  }

  if (title.includes("dermacheck") || title.includes("resumind")) {
    return "AI & Machine Learning";
  }

  if (title.includes("iphone 15") || title.includes("zentry")) {
    return "Interactive 3D & UI";
  }

  if (title.includes("lowlux")) {
    return "IoT & Smart Systems";
  }

  return "Full-Stack SaaS";
};

/* -------------------- Project Details Modal -------------------- */
const ProjectDetails = ({
  title,
  domain,
  description,
  subDescription,
  image,
  tags,
  href,
  closeModal,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center w-full h-full p-4 overflow-y-auto backdrop-blur-md bg-black/70">
      <motion.div
        className="relative max-w-2xl w-full mx-auto border shadow-2xl rounded-2xl bg-midnight border-white/10 overflow-hidden"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
      >
        {/* Ambient background glow inside modal */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-violet/10 rounded-full blur-3xl pointer-events-none" />

        <button
          onClick={closeModal}
          className="absolute z-20 p-2.5 rounded-xl top-4 right-4 bg-indigo/80 border border-white/10 hover:border-violet/50 text-white transition-colors cursor-pointer"
        >
          <img
            src="assets/close.svg"
            alt="Close"
            className="w-5 h-5 filter brightness-200"
          />
        </button>

        <div className="relative h-64 sm:h-72 w-full overflow-hidden border-b border-white/5">
          <img src={image} alt={title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-transparent" />
        </div>

        <div className="p-6 sm:p-8 relative z-10">
          <span className="inline-block px-2.5 py-1 mb-3 rounded-md bg-violet/15 border border-violet/30 font-mono text-[11px] uppercase tracking-wider text-neon">
            {domain}
          </span>

          <h3 className="text-xl sm:text-2xl font-mono font-bold text-white mb-3 tracking-wide">
            {title}
          </h3>
          <p className="mb-4 text-sm font-normal text-neutral-300 leading-relaxed">
            {description}
          </p>

          <div className="space-y-2 mb-6">
            {subDescription.map((subDesc, index) => (
              <p
                key={index}
                className="text-xs sm:text-sm font-normal text-neutral-400 leading-relaxed"
              >
                {subDesc}
              </p>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-white/5">
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <div
                  key={tag.id}
                  className="p-2 rounded-lg bg-indigo/50 border border-white/5 flex items-center justify-center"
                >
                  <img
                    src={tag.path}
                    alt={tag.name}
                    className="w-5 h-5 object-contain"
                    title={tag.name}
                  />
                </div>
              ))}
            </div>

            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet/20 border border-violet/50 text-neon hover:bg-violet/30 font-mono text-xs tracking-wider uppercase transition-all"
            >
              <span>View Source</span>{" "}
              <img
                src="assets/arrow-up.svg"
                alt="External"
                className="size-3.5 filter brightness-200"
              />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/* -------------------- Single Project Card (Bento Style) -------------------- */
const ProjectCard = ({
  title,
  domain,
  description,
  subDescription,
  href,
  image,
  tags,
}) => {
  const [isHidden, setIsHidden] = useState(false);

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.25 }}
        className="group relative rounded-2xl bg-midnight border border-white/5 hover:border-violet/50 shadow-xl transition-colors duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden p-6 sm:p-8"
      >
        {/* Subtle background glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        <div>
          {/* Thumbnail preview inside the card header */}
          <div className="relative h-48 w-full rounded-xl overflow-hidden mb-5 border border-white/5 bg-indigo/30">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 group-hover:brightness-100 transition-all duration-500"
            />
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-midnight/85 backdrop-blur-md border border-white/10 font-mono text-[10px] uppercase tracking-wider text-neon">
              {domain}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-mono font-medium text-white mb-3 group-hover:text-neon transition-colors">
            {title}
          </h3>

          <p className="text-xs sm:text-sm text-neutral-400 line-clamp-2 mb-6 leading-relaxed">
            {description}
          </p>
        </div>

        <div>
          {/* Tech stack tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {tags.map((tag) => (
              <span
                key={tag.id}
                className="px-2.5 py-1 rounded bg-indigo/60 border border-white/5 font-mono text-[11px] text-neon"
              >
                {tag.name}
              </span>
            ))}
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-white/5 flex items-center justify-between">
            <button
              onClick={() => setIsHidden(true)}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-violet hover:text-neon transition-colors cursor-pointer"
            >
              <span>ACCESS_LOGS</span>
              <img
                src="assets/arrow-right.svg"
                alt="Open details"
                className="w-4 filter brightness-200"
              />
            </button>

            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-indigo/40 hover:bg-violet/20 border border-white/5 transition-colors"
              title="External Link"
            >
              <img
                src="assets/arrow-up.svg"
                alt="External Link"
                className="w-3.5 h-3.5 filter brightness-200"
              />
            </a>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isHidden && (
          <ProjectDetails
            title={title}
            domain={domain}
            description={description}
            subDescription={subDescription}
            image={image}
            tags={tags}
            href={href}
            closeModal={() => setIsHidden(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

/* -------------------- Main Projects Section -------------------- */
const Projects = () => {
  const [selectedDomain, setSelectedDomain] = useState("All");

  // Attach resolved domain to every project
  const categorizedProjects = useMemo(
    () =>
      myProjects.map((project) => ({
        ...project,
        resolvedDomain: resolveProjectDomain(project),
      })),
    []
  );

  // Compute project counts per domain tab
  const domainCounts = useMemo(() => {
    const counts = { All: categorizedProjects.length };
    DOMAINS.slice(1).forEach((domain) => {
      counts[domain] = categorizedProjects.filter(
        (p) => p.resolvedDomain === domain
      ).length;
    });
    return counts;
  }, [categorizedProjects]);

  // Filter projects based on active tab ("All" shows everything by default)
  const filteredProjects = useMemo(() => {
    if (selectedDomain === "All") return categorizedProjects;
    return categorizedProjects.filter(
      (project) => project.resolvedDomain === selectedDomain
    );
  }, [categorizedProjects, selectedDomain]);

  return (
    <section
      className="relative c-space max-w-[1280px] mx-auto px-4 pt-36 pb-24 mb-20"
      id="projects"
    >
      {/* Section Heading */}
      <div className="text-center mb-10">
        <span className="text-violet uppercase tracking-widest text-xs font-mono block mb-3">
          // FEATURED DEPLOYMENTS & SYSTEMS
        </span>
        <h2 className="text-heading text-white">Projects</h2>
      </div>

      {/* Interactive Domain Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by IT domain"
        className="flex flex-wrap items-center justify-center gap-2.5 mb-14"
      >
        {DOMAINS.map((domain) => {
          const isActive = selectedDomain === domain;
          return (
            <button
              key={domain}
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedDomain(domain)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs tracking-wide transition-all duration-200 cursor-pointer border ${
                isActive
                  ? "bg-violet/20 border-violet/60 text-neon shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                  : "bg-midnight/90 border-white/10 text-neutral-400 hover:border-violet/40 hover:text-white"
              }`}
            >
              <span>{domain}</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] ${
                  isActive
                    ? "bg-violet/30 text-white"
                    : "bg-indigo/60 text-neutral-400"
                }`}
              >
                {domainCounts[domain] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filtered Projects Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
              domain={project.resolvedDomain}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <Crafts />
    </section>
  );
};

export default Projects;