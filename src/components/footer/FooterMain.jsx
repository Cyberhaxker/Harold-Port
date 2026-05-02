import React from 'react'
import { motion } from 'framer-motion'

const links = [
  { link: "About", section: "about" },
  { link: "Skills", section: "skills" },
  { link: "Experience", section: "experience" },
  { link: "Contact", section: "contact" },
];

const FooterMain = () => {
  return (
    <footer className='w-full bg-[#060e20] relative overflow-hidden pt-20 pb-10'>
        {/* Background Glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#73ffe3]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
            {/* Top Divider */}
            <motion.div 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "circOut" }}
                className='w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mb-12'
            />
            
            <div className='flex flex-col md:flex-row justify-between items-center gap-10'>
                {/* Brand Section */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className='flex flex-col items-center md:items-start'
                >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#73ffe3] to-[#ac89ff] flex items-center justify-center text-[#060e20] font-black text-xl">
                        H
                      </div>
                      <h2 className='text-2xl font-bold text-[#dee5ff] tracking-tight'>
                        Harold G. Muchenje
                      </h2>
                    </div>
                    <p className='mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#73ffe3] to-[#ac89ff] font-bold tracking-[0.2em] uppercase text-sm'>
                      @MAMBOC001Dev
                    </p>
                </motion.div>

                {/* Navigation Links */}
                <motion.nav 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className='flex flex-wrap justify-center gap-8'
                >
                    {links.map((item, index) => (
                      <a 
                        key={index}
                        href={`#${item.section}`} 
                        className='text-[#a3aac4] hover:text-[#73ffe3] transition-colors duration-300 font-medium tracking-wide'
                      >
                        {item.link}
                      </a>
                    ))}
                </motion.nav>
            </div>
            
            {/* Bottom Copyright */}
            <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className='mt-20 flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-8 gap-4'
            >
                <p className='text-[#a3aac4] text-sm text-center'>
                    &copy; {new Date().getFullYear()} Harold G. Muchenje. All rights reserved.
                </p>
                <div className="flex gap-6 text-sm">
                  <span className="text-[#dee5ff]/30 text-xs">Crafted with React & Framer Motion</span>
                </div>
            </motion.div>
        </div>
    </footer>
  );
};

export default FooterMain;