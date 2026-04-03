import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { projects } from '../data/portfolio';
import { ArrowLeft, Briefcase, Target, Zap } from 'lucide-react';
import { useEffect } from 'react';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <h1 className="text-2xl font-bold mb-4">Project not found</h1>
        <Link to="/" className="text-black underline">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-12"
        >
          <ArrowLeft size={20} />
          Back to Portfolio
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            <span className="text-sm font-semibold text-accent uppercase tracking-widest mb-4 block">
              {project.category}
            </span>
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-8 leading-tight">
              {project.title}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-12">
              {project.overview}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Target size={20} className="text-accent" />
                  </div>
                  <h3 className="font-bold">The Problem</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{project.problem}</p>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Zap size={20} className="text-accent" />
                  </div>
                  <h3 className="font-bold">The Outcome</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{project.outcome}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-10"
          >
            {project.client && (
              <div>
                <h4 className="text-xs font-bold text-accent uppercase tracking-widest mb-3">Client</h4>
                <p className="text-lg font-medium">{project.client}</p>
              </div>
            )}
            <div>
              <h4 className="text-xs font-bold text-accent uppercase tracking-widest mb-3">Tools Used</h4>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span key={tool} className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold text-accent uppercase tracking-widest mb-3">Process</h4>
              <ul className="space-y-2">
                {project.process.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <span className="text-accent font-bold">{i + 1}.</span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Image Gallery */}
        <div className="space-y-8">
          {project.images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-3xl overflow-hidden bg-gray-100"
            >
              <img
                src={img}
                alt={`${project.title} screenshot ${i + 1}`}
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>

        {/* Next Project CTA */}
        <div className="mt-24 pt-24 border-t border-gray-100 text-center">
          <p className="text-accent mb-4">Next Project</p>
          <Link
            to={`/project/${projects[(projects.indexOf(project) + 1) % projects.length].id}`}
            className="text-4xl md:text-6xl font-display font-bold hover:text-accent transition-colors"
          >
            {projects[(projects.indexOf(project) + 1) % projects.length].title}
          </Link>
        </div>
      </div>
    </div>
  );
}
