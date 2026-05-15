import HeroText from './HeroText';
import AboutLine from './AboutLine';
import { motion } from 'framer-motion';
import AboutMePic from '../AboutMeSection/AboutMePic';

function HeroMain() {
  return ( 
  <div className='pt-24 md:pt-40 pb-16 relative overflow-hidden'>
    <div className='flex flex-col md:flex-row max-w-[1200px] mx-auto justify-between mt-12 md:mt-32 items-center relative px-6 z-10 gap-12'>
       <HeroText /> 
        <div className='relative w-[300px] md:w-[450px] lg:w-[500px] aspect-square group'>
          {/* Decorative Glowing Rings */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#73ffe3]/20 to-[#ac89ff]/20 rounded-3xl blur-2xl group-hover:scale-110 transition-transform duration-700 opacity-50" />
          
          <motion.div 
            whileHover={{ scale: 1.02, rotate: 0 }}
            className='relative z-10 w-full h-full rounded-3xl border border-white/10 bg-[#192540]/40 backdrop-blur-md overflow-hidden shadow-2xl transition-all duration-500 rotate-2'
          >
            <img 
              src="/Harold-Port/images/hero-wallpaper.png" 
              alt="Developer Workspace" 
              className='w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700'
            />
            {/* Blending Overlay */}
            <div className='absolute inset-0 bg-gradient-to-t from-[#060e20] via-transparent to-[#73ffe3]/5' />
          </motion.div>
          
          {/* Floating Detail */}
          <div className='absolute -bottom-4 -right-4 bg-[#192540]/90 backdrop-blur-2xl border border-[#73ffe3]/30 p-4 rounded-2xl shadow-xl z-20'>
            <div className='flex items-center gap-3'>
              <div className='w-2 h-2 rounded-full bg-[#73ffe3] animate-pulse' />
              <span className='text-xs font-mono font-bold text-[#73ffe3] uppercase tracking-tighter'>System Active</span>
            </div>
          </div>
        </div>
    </div>
    <div className='max-w-[1200px] mt-24 md:mt-32 mx-auto z-10 relative px-6'>
      <AboutLine />
    </div>
    {/* V2 Background Accents */}
    <div className='absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none'></div>
    <div className='absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary/10 blur-[120px] rounded-full pointer-events-none'></div>
  </div>
  ); 
};

export default HeroMain;
