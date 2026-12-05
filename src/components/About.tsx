import { motion } from "framer-motion";
import { MapPin, Mail, Phone } from "lucide-react";
import { staggerContainer, staggerItem, scaleIn } from "../utils/animations";
import { useContent } from "../context/ContentContext";

const About = () => {
  const { personal, about, stats } = useContent();
  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={staggerItem} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-4">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Image/Visual */}
            <motion.div variants={staggerItem} className="relative">
              <div className="relative aspect-square max-w-md mx-auto">
                {/* Decorative Elements */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-secondary-500/20 to-accent-500/20 rounded-3xl rotate-6" />
                <div className="absolute inset-0 glass rounded-3xl -rotate-3" />

                {/* Main Content Box */}
                <div className="relative glass rounded-3xl p-5 sm:p-8 h-full flex flex-col justify-center items-center text-center">
                  <div className="mb-5 sm:mb-6 h-32 w-32 sm:h-40 sm:w-40 shrink-0 overflow-hidden rounded-full border-4 border-white/70 bg-slate-100 shadow-xl aspect-square">

                    {personal.image ? (
                      <img
                        src={personal.image}
                        alt={personal.name}
                        className="h-full w-full object-cover object-[center_18%]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-primary text-5xl font-display font-bold text-white">
                        {personal.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                    )}
                  </div>
                  <h3 className="text-2xl font-display font-bold text-gradient mb-2">
                    {personal.name}
                  </h3>
                  <p className="text-dark-300 mb-6">{personal.title}</p>

                  {/* Contact Info */}
                  <div className="space-y-3 w-full">
                    <div className="flex items-center justify-center gap-3 text-sm text-dark-200">
                      <MapPin className="w-4 h-4 text-primary-400" />
                      <span>{personal.location}</span>
                    </div>
                    <div className="flex items-center justify-center gap-3 text-sm text-dark-200">
                      <Mail className="w-4 h-4 text-secondary-400" />
                      <a
                        href={`mailto:${personal.email}`}
                        className="hover:text-secondary-400 transition-colors"
                      >
                        {personal.email}
                      </a>
                    </div>
                    <div className="flex items-center justify-center gap-3 text-sm text-dark-200">
                      <Phone className="w-4 h-4 text-accent-400" />
                      <span>{personal.phone1}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Bio & Stats */}
            <motion.div variants={staggerItem} className="space-y-8">
              <div>
                <h3 className="text-2xl font-display font-bold mb-4 text-dark-50">
                  {about.heading}
                </h3>
                <p className="text-dark-300 leading-relaxed mb-4">
                  {about.bio}
                </p>
                <p className="text-dark-300 leading-relaxed">
                  Based in {personal.location}, I work with clients
                  globally to create impactful digital experiences that drive
                  growth and engagement.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    variants={scaleIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="glass glass-hover rounded-2xl p-6 text-center"
                    whileHover={{ y: -5 }}
                  >
                    <div className="text-3xl sm:text-4xl font-display font-bold text-gradient mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-dark-300">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
