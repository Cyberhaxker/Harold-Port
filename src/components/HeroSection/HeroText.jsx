import GlitchText from '../GlitchText';

function HeroText() {
  return (
    <div className='flex flex-col gap-4 h-full mt-20 justify-center md:text-left sm:text-center sm:size-[400px] sm:mt-8 md:size-[480px] size-[720px]'>
    <h2 className='lg:text-2xl sm:text-xl uppercase mt-[10px] ml-[20px] text-cyan-500 text-bold'
    >
        AI/Ml-Engineer
        <span>
            <h2
     
                className='inline-block md:text-[2.8rem] lg:text-6xl sm:text-4xl mt-[20px] ml-[20px] text-white text-shadow-cyan-400 text-shadow-2xs'>
                 Harold G. Muchenje
             </h2>  
        </span>
    </h2>
        <p className='text-xl mt-2 ml-[20px] text-white'>
    Sharing my thoughts and experiences with the world. <br /> Building advanced
    and intelligent information systems<br /> that make a difference.
    </p>
  </div>
);

};
export default HeroText;
