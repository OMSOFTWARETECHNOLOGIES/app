import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact TechNova Digital Solutions for marketing, brand identity, and software services.'
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-secondary">Let&apos;s Build Your Next Growth Chapter</h1>
      <p className="mt-4 max-w-2xl text-slate-600">Share your goals and our team will prepare a tailored strategy for your business.</p>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <ContactForm />
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
          <div>
            <h2 className="text-xl font-semibold text-secondary">Contact Information</h2>
            <p className="mt-2 text-sm text-slate-600">Email: hello@technovadigital.com</p>
            <p className="text-sm text-slate-600">Phone: +1 (555) 123-9876</p>
            <p className="text-sm text-slate-600">Office: 450 Market Street, San Francisco, CA</p>
          </div>
          <div>
            <h3 className="font-semibold text-secondary">Google Maps</h3>
            <div className="mt-2 flex h-56 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-100 text-sm text-slate-500">Map Placeholder</div>
          </div>
          <div>
            <h3 className="font-semibold text-secondary">Social Media</h3>
            <ul className="mt-2 space-y-1 text-sm text-primary">
              <li>LinkedIn</li>
              <li>Instagram</li>
              <li>X (Twitter)</li>
              <li>Facebook</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
