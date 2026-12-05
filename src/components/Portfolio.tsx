import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { staggerContainer, staggerItem } from "../utils/animations";
import { useContent } from "../context/ContentContext";

const Portfolio = () => {
  const { portfolio: PORTFOLIO_ITEMS } = useContent();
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
                  onClick={(e) => {
                    const target = e.target as HTMLElement;
                    if (
                      target.closest(".swiper-button-next") ||
                      target.closest(".swiper-button-prev") ||
                      target.closest(".swiper-pagination")
                    ) {
                      return;
                    }
                    setSelectedProject(item);
                  }}
                >
                  <div className="glass-card rounded-3xl overflow-hidden h-full border border-white/5 group-hover:border-primary-500/30 transition-colors duration-500 relative">
                    {/* Image Area */}
                    <div className="relative aspect-[4/5] sm:aspect-[4/3] bg-dark-900 overflow-hidden">
                      {item.images && item.images.length > 0 ? (
                        <Swiper
                          modules={[Pagination, Navigation]}
                          pagination={{ clickable: true }}
                          navigation={{
                            prevEl: `.prev-${item.id}`,
                            nextEl: `.next-${item.id}`,
                          }}
                          spaceBetween={0}
                          slidesPerView={1}
                          breakpoints={{
                            768: {
                              allowTouchMove: false,
                            },
                            0: {
                              allowTouchMove: true,
                            },
                          }}
                          className="w-full h-full absolute inset-0 z-0"
                        >
                          {item.images.map((img, idx) => (
                            <SwiperSlide key={idx} className="w-full h-full">
                              <img
                                src={img}
                                alt={`${item.title} ${idx + 1}`}
                                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
                              />
                            </SwiperSlide>
                          ))}
                          <button
                            className={`swiper-button-prev prev-${item.id} !w-8 !h-8 sm:!w-10 sm:!h-10`}
                          >
                            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                          </button>
                          <button
                            className={`swiper-button-next next-${item.id} !w-8 !h-8 sm:!w-10 sm:!h-10`}
                          >
                            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                          </button>
                        </Swiper>
                      ) : item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="absolute inset-0 w-full h-full object-contain group-hover:scale-105 transition-all duration-700"
                        />
                      ) : null}

                      {/* Overlay Content */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark-950 via-dark-950/80 to-transparent flex flex-col justify-end p-6 sm:p-8 pt-24 transition-transform duration-500 z-10 pointer-events-none">
                        <div className="text-sm font-bold text-primary-400 mb-2 tracking-wider uppercase">
                          {item.category}
                        </div>
                        <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-gradient-premium transition-all">
                          {item.title}
                        </h3>
                        <div className="flex flex-wrap gap-2 mt-4 transition-opacity duration-500 delay-100">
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
              className="glass rounded-3xl max-w-5xl w-full p-8 relative max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 glass glass-hover rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Content */}
              <div className="grid md:grid-cols-2 gap-8 items-start mt-4">
                <div className="order-2 md:order-1">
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
                </div>

                {/* Media */}
                <div className="order-1 md:order-2 w-full space-y-6">
                  {selectedProject.video && (
                    <div className="w-full rounded-2xl overflow-hidden glass p-2">
                      <video
                        src={selectedProject.video}
                        controls
                        autoPlay
                        muted
                        loop
                        className="w-full h-auto rounded-xl max-h-[40vh] object-contain bg-black/50"
                      />
                    </div>
                  )}

                  {selectedProject.images &&
                  selectedProject.images.length > 0 ? (
                    <div className="w-full rounded-2xl overflow-hidden glass p-2">
                      <Swiper
                        modules={[Pagination, Navigation]}
                        pagination={{ clickable: true }}
                        navigation={{
                          prevEl: ".modal-prev",
                          nextEl: ".modal-next",
                        }}
                        spaceBetween={10}
                        slidesPerView={1}
                        className="w-full rounded-xl bg-black/50 aspect-[4/3]"
                      >
                        {selectedProject.images.map((img, idx) => (
                          <SwiperSlide
                            key={idx}
                            className="flex items-center justify-center"
                          >
                            <img
                              src={img}
                              alt={`${selectedProject.title} ${idx + 1}`}
                              className="w-full h-full object-contain"
                            />
                          </SwiperSlide>
                        ))}
                        <button className="swiper-button-prev modal-prev !w-10 !h-10">
                          <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button className="swiper-button-next modal-next !w-10 !h-10">
                          <ChevronRight className="w-6 h-6" />
                        </button>
                      </Swiper>
                    </div>
                  ) : selectedProject.image ? (
                    <div className="w-full rounded-2xl overflow-hidden glass p-2">
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        className="w-full aspect-[4/3] object-cover rounded-xl"
                      />
                    </div>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
