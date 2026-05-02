import React from 'react';
import SkillText from './SkillText';
import AllSkill from './AllSkill';
import SkillSection from './SkillSection';
import { motion } from 'framer-motion';

const SkillMain = () => {
  return (
  <section id='skills' className='py-24 relative overflow-hidden bg-[#060e20]'>
    <div className='max-w-[1200px] px-4 mx-auto'>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <SkillText />
      </motion.div>
      
      {/* Decorative glows */}
      <div className='absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-[#73ffe3]/5 blur-[120px] rounded-full pointer-events-none' />
      <div className='absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] bg-[#ac89ff]/5 blur-[120px] rounded-full pointer-events-none' />

      <div className='mt-12 relative z-10'>
        <SkillSection />
      </div>
    </div>
  </section>);
};

export default SkillMain;