import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import {
  ExternalLink,
  Layers,
  LayoutGrid,
  List,
  Eye,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { myProjects } from "../constants";
import ProjectDetails from "../components/ProjectDetails";

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'list'
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const list = ["All", ...new Set(myProjects.map((p) => p.category || "General"))];
    return list;
  }, []);

  const filteredProjects = useMemo(() => {
    return myProjects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some((tag) =>
          tag.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCelebrate = () => {
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#33c2cc", "#57db96", "#ca2f8c", "#7a57db"],
      });
    } catch {
      // fallback gracefully if canvas-confetti is unavailable
    }
  };

  return (
    <section className="relative c-space section-spacing" id="projects" style={{ scrollMarginTop: "60px" }}>
      {/* Decorative background glow */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-royal/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-aqua/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header and section summary */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <h2 className="text-heading">My Selected Projects</h2>
          <p className="mt-2 text-neutral-400 max-w-xl text-sm md:text-base">
            Explore interactive applications, clones, and creative engineering
            works built by Unnati Gaur. Filter by category, inspect tech stacks, or click for details.
          </p>
        </div>

        {/* View mode toggle */}
        <div className="flex items-center gap-2 self-start md:self-auto bg-midnight/80 p-1.5 rounded-xl border border-white/10 backdrop-blur-md">
          <button
            onClick={() => setViewMode("grid")}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm rounded-lg transition-all ${
              viewMode === "grid"
                ? "bg-gradient-to-r from-royal to-indigo text-white font-medium shadow-md shadow-royal/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            Grid View
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm rounded-lg transition-all ${
              viewMode === "list"
                ? "bg-gradient-to-r from-royal to-indigo text-white font-medium shadow-md shadow-royal/30"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            <List className="w-4 h-4" />
            Interactive List
          </button>
        </div>
      </div>

      {/* Filter and search toolbar */}
      <div className="mt-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between pb-6 border-b border-white/10">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-1.5 text-xs sm:text-sm rounded-full transition-all cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-r from-royal/40 to-indigo/60 border border-royal text-white shadow-sm shadow-royal/30 font-medium"
                    : "bg-midnight/60 border border-white/10 text-neutral-400 hover:text-white hover:border-neutral-500"
                }`}
              >
                {category}
              </motion.button>
            );
          })}
        </div>

        {/* Search input */}
        <div className="relative min-w-[240px] md:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects or tags..."
            className="w-full px-4 py-2 text-sm text-white bg-midnight/70 rounded-xl border border-white/10 placeholder-neutral-500 focus:outline-none focus:border-royal focus:ring-1 focus:ring-royal transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-2.5 text-xs text-neutral-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Projects Display: Grid or Interactive List */}
      <div className="mt-10">
        <AnimatePresence mode="popLayout">
          {filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-20 text-center text-neutral-400"
            >
              <Layers className="w-12 h-12 mx-auto mb-3 text-neutral-600 animate-bounce" />
              <p className="text-lg font-medium text-white">No projects found</p>
              <p className="text-sm">Try tweaking your search keywords or filter category.</p>
            </motion.div>
          ) : viewMode === "grid" ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-b from-navy/90 to-midnight/90 border border-royal/40 hover:border-royal transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-royal/20"
                >
                  {/* Image container with zoom overlay */}
                  <div className="relative h-48 sm:h-52 overflow-hidden bg-primary/80">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-black/30" />

                    {/* Category pill */}
                    <span className="absolute top-3 left-3 px-3 py-1 text-[11px] font-semibold tracking-wide uppercase rounded-full bg-midnight/90 text-neutral-200 border border-white/20 backdrop-blur-md">
                      {project.category || "Project"}
                    </span>

                    {/* Interactive quick action badges */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => {
                          handleCelebrate();
                          setActiveModalProject(project);
                        }}
                        title="View Full Details"
                        className="p-2 rounded-full bg-midnight/80 hover:bg-royal text-white transition-colors border border-white/10"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="External Link"
                        className="p-2 rounded-full bg-midnight/80 hover:bg-royal text-white transition-colors border border-white/10"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-col flex-1 p-5">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-400 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Highlights */}
                    {project.subDescription && project.subDescription.length > 0 && (
                      <div className="mt-4 space-y-1.5 border-t border-white/5 pt-3">
                        <div className="flex items-start gap-2 text-xs text-neutral-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 mt-0.5 shrink-0" />
                          <span className="line-clamp-1">{project.subDescription[0]}</span>
                        </div>
                      </div>
                    )}

                    {/* Tech stack tags */}
                    <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5 flex-1 py-1">
                        {project.tags.map((tag) => (
                          <div
                            key={tag.id || tag.name}
                            className="flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 border border-white/5 text-[11px] text-neutral-300 shrink-0"
                            title={tag.name}
                          >
                            {tag.path && (
                              <img src={tag.path} alt="" className="w-3.5 h-3.5" />
                            )}
                            <span>{tag.name}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={() => {
                          handleCelebrate();
                          setActiveModalProject(project);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-300 hover:text-white transition-colors cursor-pointer shrink-0"
                      >
                        Details
                        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            /* Interactive Row / List View with Expandable Modal & Hover Preview */
            <motion.div layout className="divide-y divide-white/10 border-y border-white/10">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className="group py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white/[0.03] px-4 rounded-xl transition-all duration-200"
                >
                  <div className="flex items-start md:items-center gap-4">
                    <span className="text-xl font-bold font-mono text-neutral-600 group-hover:text-aqua transition-colors">
                      0{index + 1}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold text-white group-hover:text-aqua transition-colors">
                          {project.title}
                        </h3>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-sand border border-sand/30">
                          {project.category}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-neutral-400 max-w-2xl line-clamp-1">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 self-end md:self-auto">
                    {/* Tags */}
                    <div className="hidden lg:flex items-center gap-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag.id || tag.name}
                          className="px-2.5 py-1 text-xs rounded-md bg-white/5 text-neutral-300 border border-white/5"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          handleCelebrate();
                          setActiveModalProject(project);
                        }}
                        className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-royal/30 hover:bg-royal text-white border border-royal/50 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Explore
                      </button>
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/20 text-neutral-300 hover:text-white transition-all border border-white/10"
                        title="Source Code / Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Project Details Modal */}
      {activeModalProject && (
        <ProjectDetails
          title={activeModalProject.title}
          description={activeModalProject.description}
          subDescription={activeModalProject.subDescription}
          image={activeModalProject.image}
          tags={activeModalProject.tags}
          href={activeModalProject.href}
          repoUrl={activeModalProject.repoUrl}
          closeModal={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
};

export default Projects;
