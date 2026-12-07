'use client';

import { useState } from 'react';

export function ContactForm() {
  const [inputs, setInputs] = useState({ name: '', phone: '', email: '', message: '' });

  const handleInputChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex max-w-lg flex-col gap-4 bg-primary px-8 py-12 text-black max-md:px-8 max-sm:px-3 max-sm:text-sm">
      <div className="flex items-center">
        <label htmlFor="name" className="basis-28 text-slate-200">
          Name
        </label>
        <input type="name" onChange={handleInputChange} value={inputs.name} name="name" placeholder="Enter your Full Name" className="input-field" />
      </div>
      <div className="flex items-center">
        <label htmlFor="phone" className="basis-28 text-slate-200">
          Phone No.
        </label>
        <input type="tel" onChange={handleInputChange} value={inputs.phone} name="phone" placeholder="Enter your Mobile Number" className="input-field" />
      </div>
      <div className="flex items-center">
        <label htmlFor="email" className="basis-28 text-slate-200">
          Email ID
        </label>
        <input type="email" name="email" onChange={handleInputChange} value={inputs.email} placeholder="Enter your email address" className="input-field" />
      </div>
      <div className="flex items-start">
        <label htmlFor="message" className="basis-28 text-slate-200">
          Message
        </label>
        <textarea name="message" onChange={handleInputChange} value={inputs.message} placeholder="Enter your message here" className="input-field"></textarea>
      </div>
      <button type="submit" className="primary-btn ms-24 mt-3 rounded-md text-slate-200">
        Submit
      </button>
    </form>
  );
}
