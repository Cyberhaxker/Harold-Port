import React from 'react'
import AboutMeText from './AboutMeText';
import AboutMePic from './AboutMePic';
import { motion } from 'framer-motion';

const AboutMain = () => {
  return (
    <section
      id='about'
      className='relative flex flex-col md:flex-row gap-12 lg:gap-24 px-4 max-w-[1200px] mx-auto mt-32 justify-between items-center py-24'
    >
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className='w-full md:w-1/2'
      >
        <AboutMeText />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className='w-full md:w-1/2'
      >
        <AboutMePic />
      </motion.div>
    </section>
  );
};

export default AboutMain;