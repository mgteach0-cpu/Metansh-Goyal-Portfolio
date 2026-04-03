import { motion } from 'motion/react';
import { experiences, education } from '../data/portfolio';
import { Briefcase, GraduationCap } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Experience */}
          <div>
            <div className="flex items-center gap-4 mb-12">
              <div className="p-3 bg-accent text-white rounded-2xl">
                <Briefcase size={24} />
              </div>
              <h2 className="text-3xl font-display font-bold">Experience</h2>
            </div>

            <div className="space-y-12">
              {experiences.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-8 border-l border-accent/10"
                >
                  <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 bg-accent rounded-full" />
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{exp.company}</h3>
                  <p className="text-accent font-semibold mb-1">{exp.role}</p>
                  <span className="text-sm text-gray-400 mb-4 block">
                    {exp.period}
                  </span>
                  <ul className="space-y-2">
                    {exp.description.map((item, j) => (
                      <li key={j} className="text-gray-500 text-sm leading-relaxed flex items-start gap-2">
                        <span className="mt-1.5 w-1 h-1 bg-accent/30 rounded-full shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-4 mb-12">
              <div className="p-3 bg-accent/10 text-accent rounded-2xl">
                <GraduationCap size={24} />
              </div>
              <h2 className="text-3xl font-display font-bold">Education</h2>
            </div>

            <div className="space-y-12">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-8 border-l border-accent/10"
                >
                  <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 bg-accent/20 rounded-full" />
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{edu.institution}</h3>
                  <p className="text-accent font-semibold mb-1">{edu.degree}</p>
                  <span className="text-sm text-gray-400 mb-4 block">
                    {edu.period}
                  </span>
                  {edu.description && (
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {edu.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
