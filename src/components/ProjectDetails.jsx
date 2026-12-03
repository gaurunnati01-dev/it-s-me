import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ExternalLink, CheckCircle2, Tag } from "lucide-react";

const ProjectDetails = ({
  title,
  description,
  subDescription,
  image,
  tags,
  href,
  repoUrl,
  closeModal,
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

  return (
    <AnimatePresence>
      <div
        onClick={closeModal}
        className="fixed inset-0 z-50 flex items-center justify-center w-full h-full p-3 sm:p-6 overflow-y-auto backdrop-blur-md bg-black/70"
      >
        <motion.div
          className="relative w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border shadow-2xl rounded-2xl bg-gradient-to-b from-navy to-midnight border-white/15"
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top-right cross button */}
          <button
            onClick={closeModal}
            className="absolute z-20 p-2 text-white transition-all rounded-full top-3 right-3 sm:top-4 sm:right-4 bg-midnight/85 hover:bg-royal hover:scale-105 border border-white/15 cursor-pointer shadow-lg"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Scrollable modal body */}
          <div className="overflow-y-auto">
            {/* Project banner image */}
            <div className="relative w-full h-48 sm:h-64 md:h-72 overflow-hidden bg-primary shrink-0">
              <img
                src={image}
                alt={title}
                className="object-cover object-top w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-black/40" />
            </div>

            {/* Modal content */}
            <div className="p-5 sm:p-7">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="px-3 py-1 text-[11px] font-semibold rounded-full bg-royal/30 text-blue-200 border border-royal/40">
                  Project Overview
                </span>
              </div>
              <h3 className="mb-2.5 text-xl font-bold text-white sm:text-2xl md:text-3xl leading-snug">
                {title}
              </h3>
              <p className="mb-5 text-sm sm:text-base leading-relaxed text-neutral-300">
                {description}
              </p>

              {/* Sub-description features */}
              {subDescription && subDescription.length > 0 && (
                <div className="p-4 mb-5 space-y-2.5 border rounded-xl bg-midnight/60 border-white/10">
                  <h4 className="flex items-center gap-2 mb-2 text-xs sm:text-sm font-semibold tracking-wide uppercase text-blue-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" /> Key Architecture & Highlights
                  </h4>
                  {subDescription.map((item, index) => (
                    <div key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Technologies used */}
              <div className="mb-6">
                <h4 className="flex items-center gap-2 mb-2.5 text-xs font-semibold tracking-wider uppercase text-neutral-400">
                  <Tag className="w-3.5 h-3.5 text-sand" /> Technologies & Tools
                </h4>
                <div className="flex flex-wrap gap-2">
                  {tags &&
                    tags.map((tag, index) => (
                      <div
                        key={tag.id || index}
                        className="flex items-center gap-2 px-2.5 py-1.5 text-xs rounded-lg bg-white/5 border border-white/10 text-neutral-200"
                      >
                        {tag.path && (
                          <img
                            src={tag.path}
                            alt=""
                            className="w-4 h-4 object-contain"
                            onError={(e) => {
                              e.target.style.display = "none";
                            }}
                          />
                        )}
                        <span>{tag.name}</span>
                      </div>
                    ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/10">
                {repoUrl && repoUrl !== href && (
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full sm:w-auto gap-2 px-4 py-2.5 text-sm font-medium text-neutral-200 transition-all rounded-xl border border-white/15 bg-white/5 hover:bg-white/15"
                  >
                    <span>Source Repo</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={href || "https://github.com/gaurunnati01-dev"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full sm:w-auto gap-2 px-5 py-2.5 text-sm font-medium text-white transition-all rounded-xl bg-gradient-to-r from-royal to-indigo hover:opacity-95 shadow-md shadow-royal/20"
                >
                  <span>{href && href.includes("github.com") ? "View Repository" : "Visit Live Project"}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectDetails;
