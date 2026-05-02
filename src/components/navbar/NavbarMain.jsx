import React from 'react';
import NavbarLogo from './NavbarLogo'
import NavbarLinks from './NavbarLinks'
import NavbarBtn from './NavbarBtn'
import { TiThMenu } from "react-icons/ti";
import { useState } from 'react';

function NavbarMain() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }
  return (
    <nav className='max-w-full mx-auto p-4 w-full fixed top-0 left-0 z-50 flex justify-center gap-4 mt-2'>
      <div className='flex justify-between w-full max-w-[1200px] bg-[#192540]/40 backdrop-blur-2xl items-center p-3 px-8 rounded-full border border-white/10 shadow-2xl relative overflow-hidden group'>
        {/* Subtle Inner Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#73ffe3]/5 to-[#ac89ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <NavbarLogo />
        
        {/* Desktop Links */}
        <div className="hidden lg:block">
          <NavbarLinks />
        </div>
        
        <NavbarBtn />
      </div>
      
      {/* Mobile Menu Toggle */}
      <div className='flex lg:hidden items-center justify-center bg-[#192540]/40 backdrop-blur-2xl rounded-full border border-white/10 shadow-xl overflow-hidden relative z-[60]'>
         <button 
           className='text-2xl text-[#73ffe3] p-4 hover:bg-white/5 transition-all duration-300' 
           onClick={toggleMenu}
           aria-label="Toggle Menu"
         >
           <TiThMenu />
         </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-[#060e20]/95 backdrop-blur-2xl z-50 flex flex-col items-center justify-center transition-all duration-500 lg:hidden ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <button 
          onClick={() => setMenuOpen(false)}
          className="absolute top-8 right-8 text-[#73ffe3] text-4xl"
        >
          &times;
        </button>
        <div className="w-full px-8 text-center" onClick={() => setMenuOpen(false)}>
          <NavbarLinks />
        </div>
      </div>
    </nav>
  )
}

export default NavbarMain
