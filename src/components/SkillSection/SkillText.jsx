import React from 'react'
import { Sparkles } from 'lucide-react';

const SkillText = () => {
  return (
    <div className='flex flex-col items-center mt-[100px] text-center'>
      <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono uppercase tracking-[0.2em] text-xs mb-8'>
        <Sparkles className="w-4 h-4" />
        <span>02. Expertise</span>
      </div>
      <h2 className='text-3xl md:text-5xl lg:text-7xl font-headline font-bold text-white mb-6 leading-tight relative'>
        My <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#73ffe3] to-[#ac89ff]'>Skills</span>
      </h2>
      <p className='text-lg text-muted-foreground font-medium max-w-[800px] mx-auto leading-relaxed'>
        I specialize in Artificial Intelligence, Machine Learning, Deep Learning, and Full-Stack Development. 
        With a strong foundation in programming and a passion for technology, I integrate advanced frameworks like Data Science Suite & Django. 
        I am always eager to learn, grow, and build decision-driven systems!
      </p>
    </div>
  );
};

export default SkillText; 