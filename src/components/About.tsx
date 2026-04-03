import { motion } from 'motion/react';

const skills = [
  { name: 'Adobe Illustrator', level: 90 },
  { name: 'Figma', level: 90 },
  { name: 'Adobe Photoshop', level: 88 },
  { name: 'Canva', level: 85 },
  { name: 'CorelDRAW', level: 80 },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-display font-bold mb-8">About Me</h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                Metansh Goyal is a creative Graphic and UI/UX Designer with strong skills in visual design and user experience. He creates modern, clean, and user-friendly designs that help brands stand out.
              </p>
              <p>
                With expertise in industry-standard tools like Figma, Photoshop, Illustrator, Canva, and CorelDRAW, Metansh bridges the gap between aesthetics and functionality. His approach is rooted in understanding user needs and translating them into compelling visual narratives.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gray-50 p-10 rounded-3xl border border-gray-100 shadow-sm"
          >
            <h3 className="text-2xl font-display font-bold mb-8">Technical Skills</h3>
            <div className="space-y-8">
              {skills.map((skill, index) => (
                <div key={skill.name} className="space-y-3">
                  <div className="flex justify-between items-end">
                    <span className="text-lg font-bold text-gray-900">{skill.name}</span>
                    <span className="text-accent font-bold">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-accent/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                      className="h-full bg-accent rounded-full relative"
                    >
                      <div className="absolute inset-0 bg-white/20 animate-pulse" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
