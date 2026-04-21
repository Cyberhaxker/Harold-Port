import React from 'react';
import ContactMeLeft from './ContactMeLeft';
import ContactMeRight from './ContactMeRight';
import { motion } from 'framer-motion';

const ContactMeMain = () => {
  return (
    <div id='contact' 
         className='max-w-[1200px] mx-auto items-center justify-center mt-[200px] px-4 overflow-hidden'>
        <motion.h2 
           initial={{ opacity: 0, y: -30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className='text-6xl text-cyan-400 mb-10 text-center'
        >
           Contact Me
        </motion.h2>
        <div className='flex justify-between gap-24 bg-brown p-8 rounded-2xl lg:flex-row sm:flex-col overflow-hidden'>
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className='w-full'
            >
                <ContactMeLeft/>
            </motion.div>
            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className='w-full'
            >
                <ContactMeRight/>
            </motion.div>
        </div>
    </div>
  );
};

export default ContactMeMain;