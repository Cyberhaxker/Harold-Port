import React from 'react'
import { motion } from 'framer-motion';
import { Sparkles, BrainCircuit, Code2 } from 'lucide-react';

const AboutMeText = () => {
  return (
    <div className='flex flex-col md:items-start sm:items-center md:text-left sm:text-center relative z-10'>
        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono uppercase tracking-[0.2em] text-xs mb-8'>
          <Sparkles className="w-4 h-4" />
          <span>01. About Me</span>
        </div>
        
        <h3 className='text-3xl md:text-5xl lg:text-7xl font-headline font-bold text-white mb-6 leading-[1.1] relative'>
          Architecting <br/>
          <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#73ffe3] via-[#ac89ff] to-[#73ffe3] animate-gradient-x'>
            Decision Engines
          </span>
        </h3>
        
        <div className='space-y-6 text-muted-foreground text-lg leading-relaxed mb-8'>
          <p>
            Hello World! I am an aspiring Data Scientist or Data Engineer with a profound passion for building intelligent computer systems that solve real-world complexities. 
          </p>
          <p>
            Driven by creativity and continuous innovation, I focus on delivering high-quality, architecturally robust solutions. Currently pursuing my BSc Honors in <span className='text-primary opacity-90 font-medium'>Data Science and Informatics</span> at Midlands State University, graduating in 2027.
          </p>
        </div>

        <div className='grid grid-cols-2 gap-4 mt-4 w-full'>
           <motion.div 
             whileHover={{ y: -5 }}
             className='flex items-center gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-primary/30 transition-colors group cursor-pointer'
           >
              <div className='p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-black transition-colors duration-300'>
                <BrainCircuit className="w-6 h-6" />
              </div>
              <div>
                <h4 className='text-white font-bold font-headline'>AI & ML</h4>
                <p className='text-xs text-muted-foreground'>Model Training</p>
              </div>
           </motion.div>

           <motion.div 
             whileHover={{ y: -5 }}
             className='flex items-center gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-secondary/30 transition-colors group cursor-pointer'
           >
              <div className='p-3 rounded-full bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-black transition-colors duration-300'>
                <Code2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className='text-white font-bold font-headline'>Data Science</h4>
                <p className='text-xs text-muted-foreground'>Data Engineering</p>
              </div>
           </motion.div>
        </div>
    </div>
  );
};

export default AboutMeText;
