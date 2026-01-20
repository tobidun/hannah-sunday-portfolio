import { motion } from "framer-motion";
import {
  Users,
  FileText,
  TrendingUp,
  Target,
  BarChart,
  MessageCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SERVICES } from "../utils/constants";
import { staggerContainer, staggerItem } from "../utils/animations";

// Icon mapping
const iconMap: Record<string, LucideIcon> = {
  Users,
  FileText,
  TrendingUp,
  Target,
  BarChart,
  MessageCircle,
};

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-900" />

      {/* Decorative gradient */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary-500/10 via-secondary-500/10 to-accent-500/10 rounded-full blur-3xl"
      />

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
              My <span className="text-gradient">Services</span>
            </h2>
            <p className="text-dark-300 text-lg max-w-2xl mx-auto">
              Comprehensive digital marketing solutions tailored to elevate your
              brand and drive measurable results
            </p>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full mt-6" />
          </motion.div>

          {/* Services Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
            {SERVICES.map((service, index) => {
              const Icon = iconMap[service.icon];

              return (
                <motion.div
                  key={service.id}
                  variants={staggerItem}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group relative"
                >
                  {/* Card */}
                  <div className="glass glass-hover rounded-2xl p-8 h-full relative overflow-hidden">
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 via-secondary-500/0 to-accent-500/0 group-hover:from-primary-500/10 group-hover:via-secondary-500/10 group-hover:to-accent-500/10 transition-all duration-500 rounded-2xl" />

                    <div className="relative z-10">
                      {/* Icon */}
                      <motion.div
                        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        {Icon && <Icon className="w-8 h-8 text-primary-400" />}
                      </motion.div>

                      {/* Content */}
                      <h3 className="text-xl font-display font-bold text-dark-50 mb-3 group-hover:text-gradient transition-all">
                        {service.title}
                      </h3>
                      <p className="text-dark-300 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Decorative corner */}
                      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-accent-500/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </div>

                  {/* Number badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, type: "spring" }}
                    className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold shadow-lg"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
