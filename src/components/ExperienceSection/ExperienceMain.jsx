import React from 'react';
import { motion } from 'framer-motion';

const ExperienceItem = ({ company, role, dates, details, index }) => (
  <motion.div
    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.2 }}
    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
    className="mb-12 relative border-l-2 border-green-500 pl-8 py-2 group"
  >
    <div className="absolute -left-2 top-0 w-4 h-4 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e]" />

    <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2 gap-2">
      <motion.h3
        className="text-2xl font-bold text-white group-hover:text-green-400 transition-colors duration-300"
        whileHover={{ x: 5 }}
      >
        {company}
      </motion.h3>
      <span className="text-gray-400 text-sm font-mono bg-black/40 px-3 py-1 rounded-full border border-slate-700">
        {dates}
      </span>
    </div>

    <p className="text-green-400 font-medium mb-4 text-lg italic">
      {role}
    </p>

    <ul className="space-y-3">
      {details.map((detail, idx) => (
        <motion.li
          key={idx}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: (index * 0.2) + (idx * 0.1) }}
          className="text-gray-300 flex items-start gap-2"
        >
          <span className="text-green-500">▹</span>
          {detail}
        </motion.li>
      ))}
    </ul>
  </motion.div>
);

const ExperienceMain = () => {
  const experiences = [
    {
      company: "Ministry of Health and Child Care of Zimbabwe",
      role: "Health Informatics Intern",
      dates: "August 2025 - July 2026",
      details: [
        "Optimizing Health Information Systems for improved data accuracy",
        "Implementing and managing Electronic Health Records (EHR) workflows",
        "Overseeing Systems Administration for clinic-level infrastructure",
        "Developing Data Engineering pipelines for public health reporting"
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 md:px-12 bg-black text-white overflow-hidden" >
      < div className="max-w-5xl mx-auto" >
        < motion.h2
          initial={{ opacity: 0, y: -20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-black mb-16 text-center uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600"
        >
          Professional Experience
        </motion.h2 >

        <div className="relative" >
          <div className="absolute left-0 top-0 bottom-0 w-px bg-black/40 -ml-px" />
          < div className="space-y-12" >
            {
              experiences.map((exp, index) => (
                <ExperienceItem key={index} {...exp} index={index} />
              ))
            }
          </div >
        </div >
      </div >
    </section >
  );
};

export default ExperienceMain;
