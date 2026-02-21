import type { Metadata } from 'next';
import { caseStudies } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'See how TechNova Digital Solutions delivers measurable growth across industries.'
};

export default function CaseStudiesPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-secondary">Case Studies</h1>
      {caseStudies.map((study) => (
        <article key={study.title} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-soft">
          <h2 className="text-2xl font-semibold text-secondary">{study.title}</h2>
          <p className="mt-4 text-sm text-slate-700"><strong>Problem:</strong> {study.problem}</p>
          <p className="mt-2 text-sm text-slate-700"><strong>Solution:</strong> {study.solution}</p>
          <p className="mt-2 text-sm text-slate-700"><strong>Technologies Used:</strong> {study.technologies.join(', ')}</p>
          <ul className="mt-3 flex flex-wrap gap-2">{study.results.map((result) => <li key={result} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary">{result}</li>)}</ul>
          <blockquote className="mt-4 border-l-4 border-primary pl-4 text-sm italic text-slate-600">“{study.testimonial}”</blockquote>
        </article>
      ))}
    </div>
  );
}
