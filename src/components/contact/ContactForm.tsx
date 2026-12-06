'use client';

import React, { useState } from 'react';
import { getTranslations } from '@/config/i18n';
import type { SupportedLocale } from '@/config/constants';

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

interface ContactFormProps {
  locale?: SupportedLocale;
}

export function ContactForm({ locale = 'en' }: ContactFormProps) {
  const t = getTranslations(locale);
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
        {t.contact.leaveMessage}
      </h5>

      {submitted ? (
        <div className="p-6 bg-[#F8FAFC] border border-[#E2E8F0] rounded-none text-center space-y-4">
          <p className="text-base font-medium text-[#06060B]">
            {t.contact.thankYouPrefix} {values.name}!
          </p>
          <p className="text-sm text-[#575757]">
            {t.contact.inquiryValidatedPrefix}{' '}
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
            {t.contact.sendAnother}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-normal text-[#212529] mb-1">
              {t.contact.nameLabel}
            </label>
            <input
              id="form_name"
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm rounded-none border border-[#CED4DA] bg-white text-[#212529] placeholder:text-[#6C757D] focus:border-[#3F4083] focus:outline-hidden transition-colors"
              placeholder={t.contact.namePlaceholder}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-normal text-[#212529] mb-1">
              {t.contact.emailLabel}
            </label>
            <input
              id="form_email"
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm rounded-none border border-[#CED4DA] bg-white text-[#212529] placeholder:text-[#6C757D] focus:border-[#3F4083] focus:outline-hidden transition-colors"
              placeholder={t.contact.emailPlaceholder}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-normal text-[#212529] mb-1">
              {t.contact.phoneLabel}
            </label>
            <input
              id="form_phone"
              type="text"
              name="phone"
              value={values.phone}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm rounded-none border border-[#CED4DA] bg-white text-[#212529] placeholder:text-[#6C757D] focus:border-[#3F4083] focus:outline-hidden transition-colors"
              placeholder={t.contact.phonePlaceholder}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-normal text-[#212529] mb-1">
              {t.contact.messageLabel}
            </label>
            <textarea
              name="message"
              value={values.message}
              onChange={handleChange}
              rows={5}
              className="w-full px-3.5 py-2.5 text-sm rounded-none border border-[#CED4DA] bg-white text-[#212529] placeholder:text-[#6C757D] focus:border-[#3F4083] focus:outline-hidden transition-colors"
              placeholder={t.contact.messagePlaceholder}
            />
          </div>

          <div>
            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-medium text-white primary-bg-color hover:bg-[#313272] transition-colors rounded-none"
            >
              {t.contact.submit}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
