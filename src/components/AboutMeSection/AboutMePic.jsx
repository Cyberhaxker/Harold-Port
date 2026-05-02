import React from 'react'
import { motion } from 'framer-motion'

const AboutMePic = () => {
  return (
    <div className='relative flex justify-center items-center h-[550px] w-full mt-12 md:mt-0'>
        {/* Decorative background glows */}
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[350px] md:h-[350px] bg-[#73ffe3]/10 blur-[100px] rounded-full' />
        
        {/* Main image container */}
        <motion.div 
            whileHover={{ scale: 1.05, rotate: 0 }}
            className='relative z-10 w-[280px] h-[400px] md:w-[300px] md:h-[450px] rounded-[30px] border border-white/20 bg-white/5 backdrop-blur-sm overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 md:rotate-2'
        >
          {/* Inner gradient border simulation */}
          <div className='absolute inset-0 rounded-[30px] border border-[#73ffe3]/30 z-20 pointer-events-none' />
          
          <img src="/Harold-Port/images/Mambo.png" alt="about me pic" 
          className='w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 opacity-90 hover:opacity-100'/>
          
          <div className='absolute bottom-0 left-0 w-full h-[60%] bg-gradient-to-t from-background via-background/80 to-transparent z-10 opacity-70 pointer-events-none' />
        </motion.div>

        {/* Floating badge */}
        <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className='absolute -bottom-2 right-4 lg:right-10 z-20 bg-background/90 backdrop-blur-xl border border-primary/30 p-4 rounded-xl shadow-[0_10px_30px_rgba(115,255,227,0.1)]'
        >
            <p className='text-sm text-primary font-mono tracking-wider font-bold'>Data Science &<br/>Informatics</p>
        </motion.div>
    </div>
  );
};

export default AboutMePic;
