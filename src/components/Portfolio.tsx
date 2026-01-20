import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { PORTFOLIO_ITEMS } from "../utils/constants";
import { staggerContainer, staggerItem } from "../utils/animations";

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<
    (typeof PORTFOLIO_ITEMS)[0] | null
  >(null);
  const [filter, setFilter] = useState("All");

  const categories = [
    "All",
    ...Array.from(new Set(PORTFOLIO_ITEMS.map((item) => item.category))),
  ];

  const filteredItems =
    filter === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="portfolio" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800 via-dark-900 to-dark-800" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary-500 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {/* Section Header */}
          <motion.div variants={staggerItem} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-4">
              My <span className="text-gradient-premium">Portfolio</span>
            </h2>
            <p className="text-dark-300 text-lg max-w-2xl mx-auto">
              A showcase of successful campaigns and projects that delivered
              exceptional results
            </p>
            <div className="w-20 h-1 bg-gradient-secondary mx-auto rounded-full mt-6" />
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            variants={staggerItem}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                  filter === category
                    ? "bg-gradient-secondary text-white shadow-lg font-bold"
                    : "glass-card text-dark-200 hover:text-white hover:bg-white/5"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Portfolio Grid */}
          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group relative cursor-pointer"
                  onClick={() => setSelectedProject(item)}
                >
                  <div className="glass-card rounded-3xl overflow-hidden h-full border border-white/5 group-hover:border-primary-500/30 transition-colors duration-500 relative">
                    {/* Image Area */}
                    <div className="relative aspect-[4/3] bg-dark-900 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-secondary-500/10 to-accent-500/10 group-hover:scale-110 transition-transform duration-700" />

                      {/* Typography Placeholder */}
                      <div className="absolute inset-0 flex items-center justify-center p-8">
                        <h3 className="text-4xl sm:text-5xl font-display font-black text-white/5 group-hover:text-white/20 transition-colors duration-500 text-center leading-tight">
                          {item.title}
                        </h3>
                      </div>

                      {/* Overlay Content */}
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/80 to-transparent flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="text-sm font-bold text-primary-400 mb-2 tracking-wider uppercase">
                          {item.category}
                        </div>
                        <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-gradient-premium transition-all">
                          {item.title}
                        </h3>
                        <div className="flex flex-wrap gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                          {item.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="text-xs font-medium text-dark-300 bg-white/5 px-3 py-1 rounded-full border border-white/10"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-dark-900/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass rounded-3xl max-w-2xl w-full p-8 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 glass glass-hover rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Content */}
              <div className="text-sm text-primary-400 font-medium mb-2">
                {selectedProject.category}
              </div>
              <h3 className="text-3xl font-display font-bold text-gradient mb-4">
                {selectedProject.title}
              </h3>
              <p className="text-dark-200 leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 glass text-dark-200 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
