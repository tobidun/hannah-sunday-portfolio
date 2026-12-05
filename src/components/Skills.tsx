import { motion } from "framer-motion";
import { useContent } from "../context/ContentContext";
import { staggerContainer, staggerItem } from "../utils/animations";
import { CheckCircle2, Wrench } from "lucide-react";

const Skills = () => {
  const { skills, tools } = useContent();
  return (
    <section
      id="skills"
      className="py-20 lg:py-32 relative overflow-hidden bg-dark-950"
    >
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-secondary-500/10 blur-[120px] rounded-full" />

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
              Expertise & <span className="text-gradient">Tools</span>
            </h2>
            <p className="text-dark-300 text-lg max-w-2xl mx-auto">
              A comprehensive toolkit tailored for professional social media
              management and brand growth
            </p>
            <div className="w-20 h-1 bg-gradient-primary mx-auto rounded-full mt-6" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Skills Section */}
            <motion.div
              variants={staggerItem}
              className="glass-card rounded-3xl p-8 border border-white/5"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-primary-500/20 rounded-2xl">
                  <CheckCircle2 className="w-6 h-6 text-primary-400" />
                </div>
                <h3 className="text-2xl font-display font-bold text-dark-50">
                  Core Skills
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skills.map((skill) => (
                  <motion.div
                    key={skill}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-dark-800/50 border border-white/5 group"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary-500 group-hover:scale-150 transition-transform" />
                    <span className="text-dark-200 group-hover:text-white transition-colors">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Tools Section */}
            <motion.div
              variants={staggerItem}
              className="glass-card rounded-3xl p-8 border border-white/5"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-secondary-500/20 rounded-2xl">
                  <Wrench className="w-6 h-6 text-secondary-400" />
                </div>
                <h3 className="text-2xl font-display font-bold text-dark-50">
                  Tools I Use
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {tools.map((tool) => (
                  <motion.div
                    key={tool}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 rounded-full glass border border-white/10 text-dark-200 hover:text-white hover:border-secondary-500/50 transition-all cursor-default"
                  >
                    {tool}
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-secondary-500/10 to-accent-500/10 border border-white/5">
                <p className="text-sm text-dark-300 italic">
                  "Always exploring new technologies and staying updated with
                  the latest digital marketing software to deliver the best
                  results."
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
