import React from 'react'
import { motion } from 'framer-motion'

function SubHeroSection() {
  return ( 
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className='sm:w-[400] md:w-full lg:w-full border-y-[0.5px] border-lime-400 shadow-xs text-lime-200 flex justify-around uppercase xl:text-4xl md:text-2xl sm:text-4xl py-8 items-center gap-4 bg-stone-500 mt-[140px] mb-15 overflow-hidden'
  >
     <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className='md:block sm:hidden'
     >Team Work</motion.p>
     <motion.p 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className='md:block sm:hidden'
     >Hard Work</motion.p>
     <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
     >Stategic Work</motion.p>
  </motion.div>
  );
};

export default SubHeroSection;