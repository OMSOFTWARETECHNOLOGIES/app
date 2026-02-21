import type { Metadata } from 'next';
import { CTASection } from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about TechNova Digital Solutions mission, vision, values, and team.'
};

const values = ['Integrity in delivery', 'Client-centric innovation', 'Continuous improvement', 'Results over vanity metrics'];
const team = [
  { name: 'Sarah Mitchell', role: 'Managing Director' },
  { name: 'Ibrahim Noor', role: 'Head of Growth Marketing' },
  { name: 'Emma Carter', role: 'Creative & Brand Lead' },
  { name: 'Lucas Patel', role: 'Engineering Manager' }
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
      <section>
        <h1 className="text-4xl font-bold text-secondary">About TechNova Digital Solutions</h1>
        <p className="mt-4 max-w-3xl text-slate-600">We are a full-stack digital partner helping businesses convert ideas into market-leading outcomes through strategy, design, and technology.</p>
      </section>
      <section className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6"><h2 className="text-2xl font-semibold text-secondary">Mission</h2><p className="mt-3 text-slate-600">Empower organizations with integrated digital solutions that accelerate growth and operational excellence.</p></div>
        <div className="rounded-xl border border-slate-200 bg-white p-6"><h2 className="text-2xl font-semibold text-secondary">Vision</h2><p className="mt-3 text-slate-600">Become the most trusted transformation partner for ambitious businesses worldwide.</p></div>
      </section>
      <section>
        <h2 className="text-3xl font-bold text-secondary">Our Story</h2>
        <p className="mt-4 max-w-4xl text-slate-600">TechNova began with a simple belief: growth happens faster when marketing, branding, and technology work as one system. Today, we serve startups, SMEs, and enterprises with scalable solutions built for long-term impact.</p>
      </section>
      <section>
        <h2 className="text-3xl font-bold text-secondary">Core Values</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">{values.map((value) => <li key={value} className="rounded-lg border border-slate-200 bg-white p-4">{value}</li>)}</ul>
      </section>
      <section>
        <h2 className="text-3xl font-bold text-secondary">Leadership Team</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">{team.map((member) => <div key={member.name} className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="font-semibold text-secondary">{member.name}</h3><p className="mt-1 text-sm text-slate-600">{member.role}</p></div>)}</div>
      </section>
      <section>
        <h2 className="text-3xl font-bold text-secondary">Why We Are Different</h2>
        <p className="mt-4 max-w-4xl text-slate-600">Unlike siloed agencies, we provide one unified team across growth strategy, brand design, and software development—ensuring every initiative is coherent, measurable, and aligned with business outcomes.</p>
      </section>
      <CTASection />
    </div>
  );
}
