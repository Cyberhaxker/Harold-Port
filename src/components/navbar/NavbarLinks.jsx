import React from 'react';
import { Link } from 'react-scroll'

const links = [
  { link: "About Me", section: "about" },
  { link: "Skills", section: "skills" },
  { link: "Experience", section: "experience" },
  { link: "Contact", section: "contact" },
];

function NavbarLinks() {
  return (
    <ul className='flex gap-8 text-[#dee5ff] font-bold text-center lg:flex-row sm:flex-col lg:relative sm:absolute sm:top-[120%] left-[50%] -translate-x-[50%] lg:text-md sm:text-xl sm:w-full py-4'>
      {links.map((link, index) => (
        <li key={index} className='group'>
            <Link 
            to={link.section} 
            smooth={true}
            duration={500}
            offset={-130}
            className='cursor-pointer text-[#a3aac4] hover:text-[#73ffe3] transition-all duration-300 font-semibold tracking-wide'>
              {link.link}
            </Link>

            <div className='mx-auto bg-gradient-to-r from-[#73ffe3] to-[#ac89ff] w-0 group-hover:w-full h-[2px] mt-1 transition-all duration-500 rounded-full'></div>
         </li>
      ))}
    </ul>
  ); 
}; 

export default NavbarLinks; 
