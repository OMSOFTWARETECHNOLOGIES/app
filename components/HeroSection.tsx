import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-secondary to-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <p className="mb-4 inline-block rounded-full bg-white/10 px-4 py-2 text-sm">For Startups, SMEs & Enterprises</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
          Transforming Ideas into Digital Success
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-200">
          TechNova Digital Solutions helps ambitious businesses accelerate growth through modern marketing, premium branding, and scalable software engineering.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/contact" className="rounded-md bg-primary px-6 py-3 font-semibold hover:bg-blue-700">Book a Strategy Call</Link>
          <Link href="/services" className="rounded-md border border-white/40 px-6 py-3 font-semibold hover:bg-white/10">Explore Services</Link>
        </div>
      </div>
    </section>
  );
}
