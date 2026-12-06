import React from "react";

const ContactForm = () => {
  return (
    <form action="#" className="pt-3 space-y-3 lg:w-100">
      {/* Name field */}
      <div>
        <label
          htmlFor="name"
          className="block mb-2 text-sm font-medium hover:cursor-pointer"
        >
          Name
        </label>
        <input
          type="text"
          id="name"
          className="block p-3 w-full text-sm text-[#212529] bg-[#f5f5f5] rounded-lg shadow-sm border border-[#f5f5f5] focus:bg-[#f3f6fe] focus:outline-0 focus:border-[#86b7fe] transition-all duration-300"
          placeholder="Full Name*"
          required
        />
      </div>
      {/* Email field */}
      <div>
        <label
          htmlFor="email"
          className="block mb-2 text-sm font-medium hover:cursor-pointer"
        >
          Email
        </label>
        <input
          type="email"
          id="email"
          className="block p-3 w-full text-sm text-[#212529] bg-[#f5f5f5] rounded-lg shadow-sm border border-[#f5f5f5] focus:bg-[#f3f6fe] focus:outline-0 focus:border-[#86b7fe] transition-all duration-300"
          placeholder="Email *"
          required
        />
      </div>
      {/* Phone field */}
      <div>
        <label
          htmlFor="phone"
          className="block mb-2 text-sm font-medium hover:cursor-pointer"
        >
          Phone
        </label>
        <input
          type="tel"
          id="phone"
          className="block p-3 w-full text-sm text-[#212529] bg-[#f5f5f5] rounded-lg shadow-sm border border-[#f5f5f5] focus:bg-[#f3f6fe] focus:outline-0 focus:border-[#86b7fe] transition-all duration-300"
          placeholder="Contact No.*"
          required
        />
      </div>
      {/* Message field */}
      <div>
        <label
          htmlFor="message"
          className="block mb-2 text-sm font-medium hover:cursor-pointer"
        >
          Message
        </label>
        <textarea
          id="message"
          rows="6"
          className="block p-2.5 w-full text-sm text-[#212529] bg-[#f5f5f5] rounded-lg shadow-sm border border-[#f5f5f5] focus:bg-[#f3f6fe] focus:outline-0 focus:border-[#86b7fe] transition-all duration-300"
          placeholder="Comments"
        ></textarea>
      </div>
      <button
        type="submit"
        className="primary-bg-color text-[0.94rem] rounded-lg text-white font-medium hover:cursor-pointer hover:!bg-[var(--hover-color)] py-3 px-5 transition-colors duration-500"
      >
        Submit
      </button>
    </form>
  );
};

export default ContactForm;
