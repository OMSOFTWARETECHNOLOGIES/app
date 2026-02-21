import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-secondary text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <h3 className="text-xl font-bold text-white">TechNova Digital Solutions</h3>
          <p className="mt-4 text-sm text-slate-300">Transforming Ideas into Digital Success.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Services</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Digital Marketing</li>
            <li>IT & Brand Identity</li>
            <li>Custom Software Development</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Company</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/case-studies">Case Studies</Link></li>
            <li><Link href="/blog">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>hello@technovadigital.com</li>
            <li>+1 (555) 123-9876</li>
            <li>450 Market Street, San Francisco, CA</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-700 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} TechNova Digital Solutions. All rights reserved.
      </div>
    </footer>
  );
}
