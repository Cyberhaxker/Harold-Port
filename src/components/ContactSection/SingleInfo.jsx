import React from 'react'

const SingleInfo = ({ text, Image }) => {
  return (
    <div className='flex gap-4 items-center justify-start group cursor-pointer'>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-[#73ffe3] group-hover:bg-[#73ffe3] group-hover:text-[#060e20] transition-all duration-300 backdrop-blur-md">
          {Image && <Image className='text-2xl'/>}
        </div>
        <p className='text-[#dee5ff] text-lg font-medium group-hover:text-[#73ffe3] transition-colors duration-300'>{text}</p>
    </div>
  );
};

export default SingleInfo;