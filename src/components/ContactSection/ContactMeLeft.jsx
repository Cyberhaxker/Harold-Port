import React from 'react'
import ContactForm from './ContactForm';

const ContactMeLeft = () => {
  return (
    <div className='flex flex-col gap-8 w-full relative z-10'>
        <div>
            <h2 className='text-[#73ffe3] text-3xl font-bold mb-4 uppercase tracking-wider'>Get In Touch</h2>
            <p className='text-[#dee5ff]/80 text-lg leading-relaxed'>
              Feel free to reach out if you would like to collaborate.
              <br />
              <span className="text-[#ac89ff]">You are just few clicks away!</span>
            </p>
        </div>
        <div className="mt-2">
          <ContactForm />
        </div>
    </div>
  );
};

export default ContactMeLeft;