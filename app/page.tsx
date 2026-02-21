import { CTASection } from '@/components/CTASection';
import { FAQAccordion } from '@/components/FAQAccordion';
import { HeroSection } from '@/components/HeroSection';
import { CaseStudyCard, FeatureCard, PricingCard, ServiceCard, TestimonialCard } from '@/components/cards';
import { caseStudies, clientLogos, faqs, pricingPlans, processSteps, servicesOverview, testimonials, whyChooseUs } from '@/lib/data';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-slate-500">Trusted by fast-growing companies</p>
        <div className="mt-6 grid gap-4 text-center text-sm font-semibold text-slate-600 sm:grid-cols-5">
          {clientLogos.map((logo) => <span key={logo} className="rounded-md border border-slate-200 bg-white p-3">{logo}</span>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-secondary">Growth strategy, creative precision, and engineering excellence.</h2>
        <p className="mt-4 max-w-3xl text-slate-600">We help business owners and leadership teams bridge the gap between vision and execution—so every campaign, design asset, and software release drives measurable business value.</p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-secondary">Services Overview</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">{servicesOverview.map((service) => <ServiceCard key={service.title} {...service} />)}</div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-secondary">Why Choose TechNova</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{whyChooseUs.map((item) => <FeatureCard key={item.title} {...item} />)}</div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-secondary">Our Process</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.step} className="rounded-xl border border-slate-200 p-5">
                <p className="text-sm font-bold text-primary">{step.step}</p>
                <h3 className="mt-2 font-semibold text-secondary">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-secondary">Case Studies</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">{caseStudies.map((study) => <CaseStudyCard key={study.title} {...study} />)}</div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-secondary">Client Testimonials</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">{testimonials.map((item) => <TestimonialCard key={item.name} {...item} />)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-secondary">Pricing Plans</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">{pricingPlans.map((plan) => <PricingCard key={plan.name} {...plan} />)}</div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-secondary">Frequently Asked Questions</h2>
          <div className="mt-8">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
