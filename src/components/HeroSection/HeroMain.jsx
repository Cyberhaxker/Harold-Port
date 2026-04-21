import HeroText from './HeroText';
import AboutLine from './AboutLine';
import { motion } from 'framer-motion';
import AboutMePic from '../AboutMeSection/AboutMePic';

function HeroMain() {
  return ( 
  <div className='pt-40 pb-16 relative overflow-hidden'>
    <div className='flex md:flex-row sm:flex-col max-w-[100vh] mx-auto justify-between mt-32 items-center relative px-4 z-10'>
       <HeroText /> 
       <div className='glass-panel p-4 rounded-3xl rotate-3 hover:rotate-0 transition-transform duration-500'>
          <AboutMePic/>
        </div>
       
    </div>
    <div className='max-w-[1200px] mt-32 mx-auto z-10 relative'>
      <AboutLine />
    </div>
    {/* V2 Background Accents */}
    <div className='absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none'></div>
    <div className='absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary/10 blur-[120px] rounded-full pointer-events-none'></div>
  </div>
  ); 
};

export default HeroMain;
