import Link from 'next/link';

export function CTASection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-secondary px-8 py-14 text-center text-white">
        <h2 className="text-3xl font-bold">Ready to unlock your next stage of growth?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-300">Partner with TechNova Digital Solutions to align strategy, branding, and technology into one high-impact growth engine.</p>
        <Link href="/contact" className="mt-8 inline-block rounded-md bg-accent px-6 py-3 font-semibold text-slate-900">Schedule a Consultation</Link>
      </div>
    </section>
  );
}
