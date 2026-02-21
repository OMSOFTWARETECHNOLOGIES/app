import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore digital marketing, IT & brand identity, and custom software development services.'
};

const sections = [
  {
    id: 'digital-marketing',
    title: 'Digital Marketing Services',
    intro: 'Performance-focused campaigns that connect your brand with high-intent customers.',
    services: [
      'SEO',
      'Social Media Marketing',
      'Performance Ads',
      'Content Marketing',
      'Email Marketing'
    ]
  },
  {
    id: 'it-id',
    title: 'IT & ID (Graphic/Brand Identity) Work',
    intro: 'Visually compelling systems that strengthen brand recall and customer confidence.',
    services: ['Logo Design', 'Brand Identity', 'Graphic Design', 'UI/UX Design', 'Website Design']
  },
  {
    id: 'software-development',
    title: 'Custom Software Development',
    intro: 'Tailored software products built for scale, automation, and competitive advantage.',
    services: ['Custom Web Applications', 'Mobile App Development', 'CRM/ERP Solutions', 'SaaS Development', 'API Development']
  }
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-16 sm:px-6 lg:px-8">
      <section>
        <h1 className="text-4xl font-bold text-secondary">Services Built for Growth and Scale</h1>
        <p className="mt-4 max-w-3xl text-slate-600">Each service combines strategic planning, senior execution, and measurable outcomes tailored to your business model.</p>
      </section>
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-soft">
          <h2 className="text-3xl font-bold text-secondary">{section.title}</h2>
          <p className="mt-3 max-w-3xl text-slate-600">{section.intro}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {section.services.map((service) => (
              <article key={service} className="rounded-lg border border-slate-200 p-5">
                <h3 className="font-semibold text-secondary">{service}</h3>
                <p className="mt-2 text-sm text-slate-600">Description: End-to-end planning and execution for {service.toLowerCase()} aligned with your goals.</p>
                <p className="mt-2 text-sm text-slate-600">Key Features: Strategy, implementation, analytics, and optimization.</p>
                <p className="mt-2 text-sm text-slate-600">Benefits: Better efficiency, stronger brand positioning, and higher ROI.</p>
                <Link href="/contact" className="mt-4 inline-block text-sm font-semibold text-primary">Get Started →</Link>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
