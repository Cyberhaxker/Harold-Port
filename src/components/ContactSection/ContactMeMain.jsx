import React from 'react';
import ContactMeLeft from './ContactMeLeft';
import ContactMeRight from './ContactMeRight';
import { motion } from 'framer-motion';

const ContactMeMain = () => {
  return (
    <div id='contact' 
         className='max-w-[1200px] mx-auto items-center justify-center mt-[150px] px-4 relative'>
        
        {/* Background Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#73ffe3]/5 blur-[120px] rounded-full pointer-events-none z-0" />

        <motion.div
           initial={{ opacity: 0, y: -30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="text-center relative z-10 mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-[#73ffe3] to-[#ac89ff] inline-block">
            Get In Touch
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-[#73ffe3] to-[#ac89ff] mx-auto mt-6 rounded-full" />
        </motion.div>

        <div className='relative z-10 flex justify-between gap-12 bg-[#192540]/40 backdrop-blur-2xl p-10 rounded-3xl border border-white/5 shadow-2xl lg:flex-row flex-col overflow-hidden'>
            {/* Inner Glow */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#ac89ff]/10 blur-[80px] rounded-full pointer-events-none -mr-32 -mt-32" />
            
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className='w-full'
            >
                <ContactMeLeft/>
            </motion.div>
            
            <div className="w-px bg-white/10 hidden lg:block" />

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