import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '../data/portfolio';
import { Category } from '../types';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Layout, Palette, Share2, Package, Megaphone, Image as ImageIcon } from 'lucide-react';

const categories: Category[] = [
  'UI/UX Design', 
  'Branding & Logo', 
  'Social Media & Marketing', 
  'Packaging Design', 
  'Other Creative Work'
];

const categoryIcons: Record<Category, React.ReactNode> = {
  'UI/UX Design': <Layout size={24} />,
  'Branding & Logo': <Palette size={24} />,
  'Social Media & Marketing': <Share2 size={24} />,
  'Packaging Design': <Package size={24} />,
  'Other Creative Work': <ImageIcon size={24} />,
};

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  const filteredProjects = useMemo(() => 
    activeCategory 
      ? projects.filter(p => p.category === activeCategory)
      : [],
    [activeCategory]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    categories.forEach(cat => {
      counts[cat] = projects.filter(p => p.category === cat).length;
    });
    return counts;
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="portfolio" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-4xl font-display font-bold mb-4">Projects</h2>
            <p className="text-gray-500 max-w-md">
              Explore my work across various design disciplines, from digital products to visual identities.
            </p>
          </div>

          {activeCategory && (
            <button
              onClick={() => setActiveCategory(null)}
              className="px-6 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium hover:bg-gray-50 transition-all flex items-center gap-2"
            >
              <span className="text-lg">←</span> Back to Categories
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {!activeCategory ? (
            <motion.div
              key="category-grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveCategory(cat)}
                  className="group relative p-10 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-accent/10 transition-all text-left flex flex-col justify-between min-h-[260px]"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 rounded-2xl bg-accent/5 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                      {categoryIcons[cat]}
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight size={20} className="text-accent" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-gray-900 group-hover:text-accent transition-colors leading-tight">
                      {cat}
                    </h3>
                    <p className="text-gray-400 text-sm mt-2 font-medium">
                      {categoryCounts[cat]} Projects
                    </p>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="project-grid"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <div className="flex items-center gap-4">
                <h3 className="text-2xl font-display font-bold text-gray-900">{activeCategory}</h3>
                <div className="h-px flex-grow bg-accent/20" />
              </div>

              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    variants={itemVariants}
                    className="group"
                  >
                    <Link to={`/project/${project.id}`} className="block">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-200 mb-4">
                        <img
                          src={project.thumbnail}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center translate-y-4 group-hover:translate-y-0 transition-transform">
                            <ArrowUpRight size={24} className="text-black" />
                          </div>
                        </div>
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                          {project.category}
                        </span>
                        <h3 className="text-xl font-bold mt-1 group-hover:text-accent transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                          {project.shortDescription}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
              
              {filteredProjects.length === 0 && (
                <div className="py-20 text-center">
                  <p className="text-gray-400">No projects found in this category yet.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
