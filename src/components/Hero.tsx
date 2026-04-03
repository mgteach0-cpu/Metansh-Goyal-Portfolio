import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10 opacity-50" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10 opacity-50" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8 leading-[1.1]">
              Hi, I'm <span className="text-accent">Metansh.</span><br />
              Graphic & UI/UX Designer.
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 mb-10 leading-relaxed max-w-2xl">
              Designing visuals that connect, convert, and inspire. Creating premium digital experiences with a focus on minimalism and impact.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="#portfolio"
                className="w-full sm:w-auto px-8 py-4 bg-accent text-white rounded-full font-medium flex items-center justify-center gap-2 hover:bg-accent/90 transition-all group"
              >
                View My Work
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 border border-accent/20 text-gray-900 rounded-full font-medium hover:bg-accent/5 transition-all text-center"
              >
                Hire Me
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] md:aspect-square rounded-3xl overflow-hidden bg-gray-100">
              <img
                src="https://i.ibb.co/XxqSqHzV/Gemini-Generated-Image-ngl0cdngl0cdngl0.png"
                alt="Metansh Goyal"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-2xl -z-10 hidden md:block" />
            <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-accent/20 rounded-full -z-10 hidden md:block" />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <div className="w-6 h-10 border-2 border-accent/20 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 bg-accent rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
