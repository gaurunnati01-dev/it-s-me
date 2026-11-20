import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ExternalLink, CheckCircle2, Tag } from "lucide-react";

const ProjectDetails = ({
  title,
  description,
  subDescription,
  image,
  tags,
  href,
  closeModal,
}) => {
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center w-full h-full p-4 overflow-y-auto backdrop-blur-md bg-black/60">
        <motion.div
          className="relative w-full max-w-2xl my-8 overflow-hidden border shadow-2xl rounded-2xl bg-gradient-to-b from-navy to-midnight border-white/15"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={closeModal}
            className="absolute z-10 p-2 text-white transition-colors rounded-full top-4 right-4 bg-midnight/80 hover:bg-white/20 border border-white/10"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Project banner image */}
          <div className="relative w-full h-64 overflow-hidden bg-primary sm:h-72">
            <img
              src={image}
              alt={title}
              className="object-cover object-top w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-black/40" />
          </div>

          {/* Modal content */}
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-royal/30 text-aqua border border-aqua/30">
                Project Overview
              </span>
            </div>
            <h3 className="mb-3 text-2xl font-bold text-white sm:text-3xl">
              {title}
            </h3>
            <p className="mb-6 leading-relaxed text-neutral-300">
              {description}
            </p>

            {/* Sub-description features */}
            {subDescription && subDescription.length > 0 && (
              <div className="p-4 mb-6 space-y-2 border rounded-xl bg-midnight/60 border-white/10">
                <h4 className="flex items-center gap-2 mb-3 text-sm font-semibold tracking-wide uppercase text-aqua">
                  <CheckCircle2 className="w-4 h-4 text-mint" /> Key Architecture & Highlights
                </h4>
                {subDescription.map((item, index) => (
                  <div key={index} className="flex items-start gap-2.5 text-sm text-neutral-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-aqua mt-2 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Technologies used */}
            <div className="mb-6">
              <h4 className="flex items-center gap-2 mb-3 text-xs font-semibold tracking-wider uppercase text-neutral-400">
                <Tag className="w-3.5 h-3.5 text-sand" /> Technologies & Tools
              </h4>
              <div className="flex flex-wrap gap-2">
                {tags &&
                  tags.map((tag, index) => (
                    <div
                      key={tag.id || index}
                      className="flex items-center gap-2 px-3 py-1.5 text-xs rounded-lg bg-white/5 border border-white/10 text-neutral-200"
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
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
              <button
                onClick={closeModal}
                className="px-4 py-2 text-sm text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                Close
              </button>

              <div className="flex items-center gap-3">
                <a
                  href={href || "https://github.com/gaurunnati01-dev"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white transition-all rounded-xl bg-gradient-to-r from-royal to-indigo hover:opacity-95 shadow-md shadow-royal/20"
                >
                  <span>Explore Repository / Code</span>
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
