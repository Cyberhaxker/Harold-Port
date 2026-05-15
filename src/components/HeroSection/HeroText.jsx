import GlitchText from '../GlitchText';

function HeroText() {
  return (
    <div className='flex flex-col gap-4 justify-center md:text-left text-center w-full md:max-w-[600px]'>
      <h2 className='text-sm md:text-lg lg:text-2xl uppercase tracking-[0.3em] text-[#73ffe3] font-black'>
        Data Scientist/Engineer
      </h2>
      <h1 className='text-4xl md:text-5xl lg:text-7xl font-black text-white leading-tight'>
        Harold G. <br/>
        <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#73ffe3] to-[#ac89ff]'>Muchenje</span>
      </h1>
      <p className='text-lg md:text-xl text-[#dee5ff]/80 leading-relaxed mt-4'>
        Sharing my thoughts and experiences with the world. <br className="hidden md:block" /> 
        Building advanced and intelligent systems that make a difference.
      </p>
    </div>
  );
}
export default HeroText;
