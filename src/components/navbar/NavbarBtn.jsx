import React from "react";
import { LuCircleArrowOutDownRight } from "react-icons/lu";

function NavbarBtn() {
  return (
    <button 
      onClick={() => alert("Call +263787601944")} 
      className='px-6 py-2.5 rounded-full text-lg font-black text-[#060e20] bg-gradient-to-r from-[#73ffe3] to-[#ac89ff] flex items-center gap-2 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-[#73ffe3]/20'
    >
        Hire Me  
        <div className='sm:hidden md:block text-2xl'>
          <LuCircleArrowOutDownRight />
        </div>
    </button>
  )
}

export default NavbarBtn  