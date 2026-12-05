import { motion } from "framer-motion";
import { ArrowUp, Heart } from "lucide-react";
import { NAV_LINKS } from "../utils/constants";
import { fadeIn } from "../utils/animations";
import { useContent } from "../context/ContentContext";

const Footer = () => {
  const { personal } = useContent();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-dark-900 border-t border-white/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h3 className="text-2xl font-display font-bold text-gradient mb-3">
              {personal.name}
            </h3>
            <p className="text-dark-300 text-sm leading-relaxed">
              {personal.title}
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-display font-semibold text-dark-50 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-dark-300 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-display font-semibold text-dark-50 mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-dark-300">
              <li>
                <a
                  href={`mailto:${personal.email}`}
                  className="hover:text-primary-400 transition-colors"
                >
                  {personal.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${personal.phone1}`}
                  className="hover:text-primary-400 transition-colors"
                >
                  {personal.phone1}
                </a>
              </li>
              <li className="text-dark-400">{personal.location}</li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-dark-400 text-sm text-center sm:text-left">
              © {new Date().getFullYear()} {personal.name}. All rights
              reserved.
            </p>
            <p className="text-dark-400 text-sm flex items-center gap-1">
              Made with{" "}
              <Heart className="w-4 h-4 text-primary-400 fill-primary-400" /> by
              Hannah Sunday
            </p>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-primary text-white rounded-full shadow-lg flex items-center justify-center z-40"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
};

export default Footer;
