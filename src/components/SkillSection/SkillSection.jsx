import React from 'react'
import { FaPython, FaJava, FaReact, FaHtml5, FaDocker, FaGitAlt, FaLinux } from "react-icons/fa6";
import { SiAnaconda, SiDjango, SiMysql, SiMlflow, SiDvc, SiPandas, SiNumpy, SiPostgresql, SiKubernetes, SiGithubactions, SiPytorch, SiTensorflow, SiScikitlearn, SiOpencv } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaRProject } from "react-icons/fa";
import { motion } from 'framer-motion';

const skillGroups = [
  {
    category: "Programming",
    iconColor: "text-[#73ffe3]",
    skills: [
      { name: "Python", icon: FaPython },
      { name: "Java", icon: FaJava },
      { name: "R", icon: FaRProject },
      { name: "Django", icon: SiDjango },
      { name: "React", icon: FaReact },
      { name: "HTML", icon: FaHtml5 },
      { name: "Tailwind", icon: RiTailwindCssFill },
    ]
  },
  {
    category: "DevOps",
    iconColor: "text-[#ac89ff]",
    skills: [
      { name: "Docker", icon: FaDocker },
      { name: "Git", icon: FaGitAlt },
      { name: "Linux", icon: FaLinux },
      { name: "Actions", icon: SiGithubactions },
      { name: "K8s", icon: SiKubernetes },
    ]
  },
  {
    category: "Data Analysis",
    iconColor: "text-[#73ffe3]",
    skills: [
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Anaconda", icon: SiAnaconda },
      { name: "Pandas", icon: SiPandas },
      { name: "NumPy", icon: SiNumpy },
    ]
  },
  {
    category: "Machine Learning & AI",
    iconColor: "text-[#ac89ff]",
    skills: [
      { name: "PyTorch", icon: SiPytorch },
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "Scikit-Learn", icon: SiScikitlearn },
      { name: "OpenCV", icon: SiOpencv },
      { name: "MLflow", icon: SiMlflow },
    ]
  }
];

const SkillSection = () => {
  return ( 
    <div className='grid grid-cols-1 md:grid-cols-2 gap-8 my-16 px-4'>
        {skillGroups.map((group, groupIndex) => (
          <motion.div 
            key={groupIndex}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
            className='bg-[#192540]/40 backdrop-blur-xl p-8 rounded-3xl border border-white/5 hover:border-[#73ffe3]/20 transition-all duration-500 shadow-2xl relative overflow-hidden group'
          >
            {/* Background Accent */}
            <div className={`absolute -top-10 -right-10 w-32 h-32 blur-[60px] rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-500 ${groupIndex % 2 === 0 ? 'bg-[#73ffe3]' : 'bg-[#ac89ff]'}`} />
            
            <h3 className={`text-2xl font-black mb-8 uppercase tracking-widest ${groupIndex % 2 === 0 ? 'text-[#73ffe3]' : 'text-[#ac89ff]'}`}>
              {group.category}
            </h3>
            
            <div className='grid grid-cols-3 sm:grid-cols-4 gap-6'>
              {group.skills.map((skill, skillIndex) => (
                <div key={skillIndex} className='flex flex-col items-center gap-3 group/skill cursor-default'>
                  <div className='w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#dee5ff]/40 group-hover/skill:text-[#dee5ff] group-hover/skill:bg-white/10 group-hover/skill:border-white/20 transition-all duration-300 shadow-lg'>
                    <skill.icon className='text-3xl transition-transform duration-300 group-hover/skill:scale-110' />
                  </div>
                  <span className='text-xs font-mono font-bold text-[#a3aac4] group-hover/skill:text-white transition-colors uppercase'>
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
    </div>
  );
};

export default SkillSection;