import React from "react"

function NavbarLogo() {
  return (
    <div className="navbar-logo">
        <h1 className='text-2xl sm:hidden md:block font-black text-transparent bg-clip-text bg-gradient-to-r from-[#73ffe3] to-[#ac89ff] tracking-tight hover:scale-105 transition-transform duration-300 cursor-pointer'>
          Harold G. Muchenje
        </h1>
        <h1 className='text-transparent bg-clip-text bg-gradient-to-r from-[#73ffe3] to-[#ac89ff] font-black text-3xl sm:block md:hidden'>
          HM
        </h1>
    </div>
  )
}

export default NavbarLogo