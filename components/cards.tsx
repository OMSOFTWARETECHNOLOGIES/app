import Link from 'next/link';

export function ServiceCard({ title, description, features, href }: { title: string; description: string; features: string[]; href: string }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
      <h3 className="text-xl font-semibold text-secondary">{title}</h3>
      <p className="mt-3 text-slate-600">{description}</p>
      <ul className="mt-4 space-y-2 text-sm text-slate-700">
        {features.map((feature) => <li key={feature}>• {feature}</li>)}
      </ul>
      <Link href={href} className="mt-5 inline-block text-sm font-semibold text-primary">Learn more →</Link>
    </article>
  );
}

export function FeatureCard({ title, text }: { title: string; text: string }) {
  return (
    <article className="rounded-xl border border-slate-200 p-6">
      <h3 className="font-semibold text-secondary">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{text}</p>
    </article>
  );
}

export function TestimonialCard({ quote, name, role }: { quote: string; name: string; role: string }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
      <p className="text-slate-700">“{quote}”</p>
      <p className="mt-4 font-semibold text-secondary">{name}</p>
      <p className="text-sm text-slate-500">{role}</p>
    </article>
  );
}

export function PricingCard({ name, price, description, features, featured }: { name: string; price: string; description: string; features: string[]; featured?: boolean }) {
  return (
    <article className={`rounded-2xl border p-6 ${featured ? 'border-primary bg-blue-50' : 'border-slate-200 bg-white'}`}>
      <h3 className="text-xl font-semibold text-secondary">{name}</h3>
      <p className="mt-2 text-3xl font-bold text-primary">{price}</p>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
      <ul className="mt-4 space-y-2 text-sm text-slate-700">
        {features.map((feature) => <li key={feature}>✓ {feature}</li>)}
      </ul>
      <Link href="/contact" className="mt-6 inline-block rounded-md bg-secondary px-4 py-2 text-sm font-semibold text-white">Choose Plan</Link>
    </article>
  );
}

export function BlogCard({ title, excerpt, category }: { title: string; excerpt: string; category: string }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-primary">{category}</p>
      <h3 className="mt-3 text-xl font-semibold text-secondary">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{excerpt}</p>
      <Link href="/blog" className="mt-4 inline-block text-sm font-semibold text-primary">Read more →</Link>
    </article>
  );
}

export function CaseStudyCard({ title, problem, solution, results }: { title: string; problem: string; solution: string; results: string[] }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="text-xl font-semibold text-secondary">{title}</h3>
      <p className="mt-3 text-sm text-slate-600"><span className="font-semibold text-slate-800">Problem:</span> {problem}</p>
      <p className="mt-2 text-sm text-slate-600"><span className="font-semibold text-slate-800">Solution:</span> {solution}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {results.map((result) => <span key={result} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-primary">{result}</span>)}
      </div>
    </article>
  );
}
