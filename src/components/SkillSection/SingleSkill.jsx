import React from 'react'
import { motion } from 'framer-motion'

const SingleSkill = ({ text, imgSvg }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className='relative group flex flex-col items-center gap-4 mx-4 cursor-pointer'
    >
        <div className='absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
        <div className='relative bg-black/40 backdrop-blur-md text-white/50 h-[100px] w-[100px] flex items-center justify-center rounded-2xl group-hover:text-primary transition-all duration-500 text-6xl border border-white/10 group-hover:border-primary/50 shadow-xl'>
            {imgSvg}
        </div>
        <p className='text-muted-foreground font-bold font-mono tracking-wider text-sm group-hover:text-white transition-colors duration-300'>{text}</p>
    </motion.div>
  );
};

export default SingleSkill;