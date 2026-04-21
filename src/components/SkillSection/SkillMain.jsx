import React from 'react';
import SkillText from './SkillText';
import AllSkill from './AllSkill';
import SkillSection from './SkillSection';
import { motion } from 'framer-motion';

const SkillMain = () => {
  return (
  <div id='skills'>
    <div className='max-w-[1200px] px-4 mx-auto min-h-[600px] mt-25 relative overflow-hidden'>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <SkillText />
      </motion.div>
      <motion.div 
         initial={{ opacity: 0, scale: 0.8 }}
         whileInView={{ opacity: 1, scale: 1 }}
         viewport={{ once: true, amount: 0.2 }}
         transition={{ duration: 0.8, delay: 0.2 }}
         className='mt-[100px] p-10 absolute left-[50%] border-lime-400 -translate-x-[50%] w-full ml-2 lg:block sm:hidden'
      >
        <AllSkill />
      </motion.div>
      <motion.div 
         initial={{ opacity: 0, x: -50 }}
         whileInView={{ opacity: 1, x: 0 }}
         viewport={{ once: true }}
         transition={{ duration: 0.8, delay: 0.3 }}
         className='sm:block lg:hidden'
      >
        <SkillSection/>
      </motion.div>
    </div>
  </div>);
};

export default SkillMain;