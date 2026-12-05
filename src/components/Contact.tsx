import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Send,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { staggerContainer, staggerItem, scaleIn } from "../utils/animations";
import { useContent } from "../context/ContentContext";

const iconMap: Record<string, LucideIcon> = {
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
};

const Contact = () => {
  const { personal, social_links } = useContent();
  return (
    <section id="contact" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-900" />

      {/* Gradient Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 right-10 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-20 left-10 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl"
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
              Get In <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-dark-300 text-lg max-w-2xl mx-auto">
              Let's collaborate and create something amazing together. I'm
              always open to discussing new projects and opportunities.
            </p>
            <div className="w-20 h-1 bg-gradient-accent mx-auto rounded-full mt-6" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Information */}
            <motion.div variants={staggerItem} className="space-y-8">
              <div>
                <h3 className="text-2xl font-display font-bold mb-6 text-dark-50">
                  Contact Information
                </h3>

                <div className="space-y-6">
                  {/* Email */}
                  <motion.a
                    href={`mailto:${personal.email}`}
                    variants={scaleIn}
                    whileHover={{ x: 10 }}
                    className="flex items-start gap-4 glass glass-hover rounded-2xl p-6 group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Mail className="w-6 h-6 text-primary-400" />
                    </div>
                    <div>
                      <div className="text-sm text-dark-400 mb-1">Email</div>
                      <div className="text-dark-100 font-medium">
                        {personal.email}
                      </div>
                    </div>
                  </motion.a>

                  {/* Phone 1 */}
                  <motion.a
                    href={`tel:${personal.phone1}`}
                    variants={scaleIn}
                    whileHover={{ x: 10 }}
                    className="flex items-start gap-4 glass glass-hover rounded-2xl p-6 group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-secondary-500/20 to-secondary-600/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Phone className="w-6 h-6 text-secondary-400" />
                    </div>
                    <div>
                      <div className="text-sm text-dark-400 mb-1">Phone</div>
                      <div className="text-dark-100 font-medium">
                        {personal.phone1}
                      </div>
                    </div>
                  </motion.a>

                  {/* Phone 2 */}
                  <motion.a
                    href={`tel:${personal.phone2}`}
                    variants={scaleIn}
                    whileHover={{ x: 10 }}
                    className="flex items-start gap-4 glass glass-hover rounded-2xl p-6 group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-accent-500/20 to-accent-600/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Phone className="w-6 h-6 text-accent-400" />
                    </div>
                    <div>
                      <div className="text-sm text-dark-400 mb-1">
                        Alternative Phone
                      </div>
                      <div className="text-dark-100 font-medium">
                        {personal.phone2}
                      </div>
                    </div>
                  </motion.a>

                  {/* Location */}
                  <motion.div
                    variants={scaleIn}
                    className="flex items-start gap-4 glass rounded-2xl p-6"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500/20 via-secondary-500/20 to-accent-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary-400" />
                    </div>
                    <div>
                      <div className="text-sm text-dark-400 mb-1">Location</div>
                      <div className="text-dark-100 font-medium">
                        {personal.location}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-xl font-display font-bold mb-4 text-dark-50">
                  Connect With Me
                </h3>
                <div className="flex gap-4">
                  {social_links.map((social) => {
                    const Icon = iconMap[social.icon];
                    return (
                      <motion.a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 glass glass-hover rounded-xl flex items-center justify-center group"
                        whileHover={{ y: -5, scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        {Icon && (
                          <Icon className="w-5 h-5 text-dark-300 group-hover:text-primary-400 transition-colors" />
                        )}
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* CTA Card */}
            <motion.div variants={staggerItem}>
              <div className="glass rounded-3xl p-8 lg:p-10 h-full flex flex-col justify-center relative overflow-hidden">
                {/* Decorative gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-secondary-500/10 to-accent-500/10" />

                <div className="relative z-10">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center mb-6 mx-auto"
                  >
                    <Send className="w-10 h-10 text-white" />
                  </motion.div>

                  <h3 className="text-3xl font-display font-bold text-center mb-4 text-gradient">
                    Ready to Start?
                  </h3>
                  <p className="text-dark-300 text-center mb-8 leading-relaxed">
                    Whether you're looking to boost your social media presence,
                    launch a new campaign, or grow your brand, I'm here to help
                    bring your vision to life.
                  </p>

                  <div className="space-y-4">
                    <motion.a
                      href={`mailto:${personal.email}`}
                      className="block w-full px-8 py-4 bg-gradient-primary text-white text-center rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Send an Email
                    </motion.a>
                    <motion.a
                      href={`tel:${personal.phone1}`}
                      className="block w-full px-8 py-4 glass glass-hover text-dark-50 text-center rounded-full font-semibold transition-all"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Call Me Now
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
