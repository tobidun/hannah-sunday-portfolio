import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { staggerContainer, staggerItem } from "../utils/animations";
import { useContent } from "../context/ContentContext";

const Hero = () => {
  const { personal, hero } = useContent();
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Video Background */}
      <div className="absolute inset-0 bg-[#07111f]">
        <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none z-10"></div>
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover opacity-50"
          >
            <source src="/social-media.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#07111f]/70 via-[#07111f]/30 to-[#07111f]/85"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div
            variants={staggerItem}
            className="inline-flex items-center gap-2 px-3 py-1.5 glass-card rounded-full mb-6 border-primary-500/30"
          >
            {personal.image ? (
              <img
                src={personal.image}
                alt=""
                className="h-5 w-5 rounded-full object-cover object-top"
              />
            ) : (
              <Sparkles className="w-3 h-3 text-primary-400" />
            )}
            <span className="text-xs font-bold uppercase tracking-wider text-dark-100">
              {hero.badge}
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={staggerItem}
            className="text-5xl sm:text-6xl lg:text-8xl font-display font-black mb-4 leading-tight tracking-tight text-white"
          >
            Hi, I'm{" "}
            <span className="text-gradient-premium block mt-1">
              {personal.name}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={staggerItem}
            className="text-lg sm:text-xl lg:text-2xl font-medium text-slate-200 mb-6"
          >
            {personal.title}
          </motion.p>

          {/* Description */}
          <motion.p
            variants={staggerItem}
            className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            {hero.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={staggerItem}
            className="flex flex-row items-center justify-center gap-4"
          >
            <motion.a
              href="#portfolio"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#portfolio")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-6 py-3 bg-gradient-primary text-white rounded-full font-semibold shadow-lg hover-lift text-base"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.a>
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-6 py-3 border border-white/30 bg-white/10 text-white backdrop-blur-md rounded-full font-semibold hover:bg-white/15 hover-lift text-base"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-slate-300 cursor-pointer"
          onClick={() => {
            document
              .querySelector("#about")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span className="text-sm font-medium">Scroll Down</span>
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
