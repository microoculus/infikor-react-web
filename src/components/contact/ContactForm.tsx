'use client';

import React, { useState } from 'react';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full">
      <h5 className="font-1 text-base sm:text-lg font-medium text-[#575757] mb-4">
        Leave Us a Message
      </h5>

      {submitted ? (
        <div className="p-6 bg-[#F8FAFC] border border-[#E2E8F0] rounded-none text-center space-y-4">
          <p className="text-base font-medium text-[#06060B]">
            Thank you for reaching out, {values.name}!
          </p>
          <p className="text-sm text-[#575757]">
            Your inquiry has been validated. You can also directly reach us at{' '}
            <a href="mailto:info@infikor.com" className="text-[#3F4083] font-medium underline">
              info@infikor.com
            </a>
          </p>
          <button
            type="button"
            onClick={() => {
              setValues(INITIAL_VALUES);
              setSubmitted(false);
            }}
            className="text-xs text-[#3F4083] hover:underline uppercase tracking-wider font-semibold"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-normal text-[#212529] mb-1">Name</label>
            <input
              id="form_name"
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm rounded-none border border-[#CED4DA] bg-white text-[#212529] placeholder:text-[#6C757D] focus:border-[#3F4083] focus:outline-hidden transition-colors"
              placeholder="Full Name *"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-normal text-[#212529] mb-1">Email</label>
            <input
              id="form_email"
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm rounded-none border border-[#CED4DA] bg-white text-[#212529] placeholder:text-[#6C757D] focus:border-[#3F4083] focus:outline-hidden transition-colors"
              placeholder="Email *"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-normal text-[#212529] mb-1">Phone</label>
            <input
              id="form_phone"
              type="text"
              name="phone"
              value={values.phone}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm rounded-none border border-[#CED4DA] bg-white text-[#212529] placeholder:text-[#6C757D] focus:border-[#3F4083] focus:outline-hidden transition-colors"
              placeholder="Contact No. *"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-normal text-[#212529] mb-1">Message</label>
            <textarea
              name="message"
              value={values.message}
              onChange={handleChange}
              rows={5}
              className="w-full px-3.5 py-2.5 text-sm rounded-none border border-[#CED4DA] bg-white text-[#212529] placeholder:text-[#6C757D] focus:border-[#3F4083] focus:outline-hidden transition-colors"
              placeholder="Comments"
            />
          </div>

          <div>
            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-medium text-white primary-bg-color hover:bg-[#313272] transition-colors rounded-none"
            >
              Submit
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
