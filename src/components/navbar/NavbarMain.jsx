import React from 'react';
import NavbarLogo from './NavbarLogo'
import NavbarLinks from './NavbarLinks'
import NavbarBtn from './NavbarBtn'
import { TiThMenu } from "react-icons/ti";
import { useState } from 'react';

function NavbarMain() {
  const [menuOpen,setMenuOpen] = useState(false);
  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }
  return (
    <nav className='max-w-full mx-auto p-4 w-full fixed top-0 left-0 z-50 flex justify-center gap-2 mt-4'>
      <div className='flex justify-between w-full max-w-[1200px] glass-nav items-center p-4 px-8 rounded-full border-[0.5px] border-white/10 shadow-xs'>
        <NavbarLogo />
        <div className={`${menuOpen ? "sm:block" : "sm:hidden"} lg:block`}>
          <NavbarLinks />
        </div>
        <NavbarBtn />
      </div>
      <div className='flex lg:hidden sm:block p-3 items-center justify-center glass-nav rounded-full border-[0.5px] border-white/10 shadow-xl'>
         <button className='text-2xl text-foreground p-2 border border-white/10 shadow-sm rounded-full hover:bg-white/10 transition-all' onClick={toggleMenu}>
         <TiThMenu />
         </button>
      </div>
    </nav>
  )
}

export default NavbarMain
