import React from 'react';
import { motion } from 'framer-motion';

const ExperienceItem = ({ company, role, dates, details, index, logo }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    whileHover={{ y: -10 }}
    className="relative w-full max-w-4xl mx-auto mb-16 p-[1px] rounded-2xl bg-gradient-to-br from-white/10 to-transparent overflow-hidden group"
  >
    {/* Animated background gradient */}
    <div className="absolute inset-0 bg-gradient-to-r from-[#73ffe3]/10 via-[#ac89ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    
    <div className="relative bg-[#192540]/40 backdrop-blur-2xl p-8 rounded-2xl border border-white/5 group-hover:border-[#73ffe3]/30 transition-all duration-500 flex flex-col md:flex-row gap-8 items-start h-full shadow-2xl">
      
      {/* Logo Section */}
      <div className="shrink-0">
        <div className="w-24 h-24 rounded-2xl bg-[#060e20]/60 backdrop-blur-md border border-white/10 flex items-center justify-center overflow-hidden shadow-xl group-hover:shadow-[#73ffe3]/10 group-hover:border-[#73ffe3]/40 transition-all duration-300">
          {logo ? (
            <img src={logo} alt={`${company} logo`} className="w-full h-full object-contain p-2" />
          ) : (
            <span className="text-3xl font-bold text-[#73ffe3]">
              {company.charAt(0)}
            </span>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 w-full">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-4">
          <div>
            <motion.h3 
              className="text-2xl font-bold text-[#dee5ff] group-hover:text-[#73ffe3] transition-colors duration-300"
            >
              {company}
            </motion.h3>
            <p className="text-[#73ffe3] font-medium text-lg mt-1">
              {role}
            </p>
          </div>
          <span className="shrink-0 text-[#a3aac4] text-sm font-mono bg-[#060e20]/60 px-4 py-2 rounded-full border border-white/5 shadow-inner backdrop-blur-md">
            {dates}
          </span>
        </div>

        <ul className="space-y-4 mt-6">
          {details.map((detail, idx) => (
            <motion.li 
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: (index * 0.1) + (idx * 0.1) }}
              className="text-[#dee5ff]/80 flex items-start gap-3 group/item"
            >
              <span className="text-[#73ffe3] mt-1.5 opacity-70 group-hover/item:opacity-100 transition-opacity">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
              <span className="leading-relaxed">{detail}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  </motion.div>
);

const ExperienceMain = () => {
  const experiences = [
    {
      company: "Ministry of Health and Child Care of Zimbabwe",
      role: "Health Informatics Intern",
      dates: "August 2025 - July 2026",
      logo: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Coat_of_arms_of_Zimbabwe.svg",
      details: [
        "Optimizing Health Information Systems for improved data accuracy",
        "Implementing and managing Electronic Health Records (EHR) workflows",
        "Overseeing Systems Administration for clinic-level infrastructure",
        "Developing Data Engineering pipelines for public health reporting"
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 px-4 md:px-8 bg-[#060e20] text-[#dee5ff] relative overflow-hidden min-h-screen flex flex-col justify-center">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#73ffe3]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#ac89ff]/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-black uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-[#73ffe3] to-[#ac89ff] inline-block">
            Experience
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-[#73ffe3] to-[#ac89ff] mx-auto mt-6 rounded-full" />
        </motion.div>

        <div className="flex flex-col gap-6">
          {experiences.map((exp, index) => (
            <ExperienceItem key={index} {...exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceMain;
