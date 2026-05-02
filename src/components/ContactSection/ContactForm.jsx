import React from 'react'
import { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { useState } from 'react';

const ContactForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleName = (e) => {
    setName(e.target.value);
  };

  const handleEmail = (e) => {
    setEmail(e.target.value);
  };

  const handleMessage = (e) => {
    setMessage(e.target.value);
  };

  const form = useRef();


  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_3sizdt9', 'template_ip1oxt7', form.current, {
        publicKey: 'sv--ejhlCfc2_KitO',
      })
      .then(
        () => {
          setName('');
          setEmail('');
          setMessage('');
          setSuccessMessage('Message sent successfully!');
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };

  return (
    <div className="w-full">
      {successMessage && (
        <div className="mb-6 p-4 rounded-xl bg-[#73ffe3]/10 border border-[#73ffe3]/20 text-[#73ffe3] text-center backdrop-blur-md">
          {successMessage}
        </div>
      )}
      <form className='flex flex-col gap-6 w-full' ref={form} onSubmit={sendEmail}>
        <div className="relative group">
          <input 
            name='from_name'
            type="text" 
            placeholder='Your Name' 
            required 
            className='w-full h-14 rounded-xl bg-white/5 border border-white/10 px-4 text-[#dee5ff] placeholder-[#a3aac4] focus:outline-none focus:border-[#73ffe3]/50 focus:bg-white/10 transition-all duration-300 backdrop-blur-md'
            value={name}
            onChange={handleName}
          />
        </div>
        
        <div className="relative group">
          <input 
            name='from_email'
            type="email" 
            placeholder='Your Email' 
            required 
            className='w-full h-14 rounded-xl bg-white/5 border border-white/10 px-4 text-[#dee5ff] placeholder-[#a3aac4] focus:outline-none focus:border-[#73ffe3]/50 focus:bg-white/10 transition-all duration-300 backdrop-blur-md'
            value={email}
            onChange={handleEmail}
          />
        </div>

        <div className="relative group">
          <textarea 
            name='message'
            cols="50" 
            rows="6" 
            placeholder='Your Message' 
            className='w-full rounded-xl bg-white/5 border border-white/10 p-4 text-[#dee5ff] placeholder-[#a3aac4] focus:outline-none focus:border-[#73ffe3]/50 focus:bg-white/10 transition-all duration-300 backdrop-blur-md resize-none'
            required
            value={message}
            onChange={handleMessage}
          />  
        </div>

        <button 
          type="submit" 
          className='w-full h-14 rounded-xl bg-gradient-to-r from-[#73ffe3] to-[#ac89ff] text-[#060e20] font-black text-lg uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-xl shadow-[#73ffe3]/20'
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactForm;