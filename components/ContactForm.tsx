'use client';

import { FormEvent, useState } from 'react';

const initialForm = { name: '', email: '', phone: '', company: '', service: '', message: '' };

export function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Partial<typeof initialForm>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Partial<typeof initialForm> = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Valid email is required';
    if (!form.service.trim()) nextErrors.service = 'Please select a service';
    if (form.message.trim().length < 10) nextErrors.message = 'Message must be at least 10 characters';
    return nextErrors;
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setForm(initialForm);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
      {submitted && <p className="rounded-md bg-green-50 p-3 text-sm text-green-700">Thank you! Our team will contact you shortly.</p>}
      {['name', 'email', 'phone', 'company'].map((field) => (
        <div key={field}>
          <input
            type={field === 'email' ? 'email' : 'text'}
            placeholder={field[0].toUpperCase() + field.slice(1)}
            value={form[field as keyof typeof form]}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            className="w-full rounded-md border border-slate-300 px-4 py-3 text-sm"
          />
          {errors[field as keyof typeof errors] && <p className="mt-1 text-xs text-red-600">{errors[field as keyof typeof errors]}</p>}
        </div>
      ))}
      <div>
        <select
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="w-full rounded-md border border-slate-300 px-4 py-3 text-sm"
        >
          <option value="">Service Interested In</option>
          <option>Digital Marketing</option>
          <option>IT & Brand Identity</option>
          <option>Custom Software Development</option>
        </select>
        {errors.service && <p className="mt-1 text-xs text-red-600">{errors.service}</p>}
      </div>
      <div>
        <textarea
          placeholder="Message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded-md border border-slate-300 px-4 py-3 text-sm"
        />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
      </div>
      <button className="w-full rounded-md bg-primary px-4 py-3 font-semibold text-white hover:bg-blue-700">Send Message</button>
    </form>
  );
}
