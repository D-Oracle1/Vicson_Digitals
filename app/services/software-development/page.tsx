import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Software Development Services — Vicson Digitals Ltd',
  description: 'Custom software development for businesses and government agencies. Scalable web apps, APIs, and mobile applications built to spec.',
};

export default function SoftwareDevelopmentPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-gradient-to-br from-charcoal via-secondary to-charcoal text-white py-20">
          <div className="container-custom">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Software Development Services</h1>
            <p className="text-xl text-gray-200 max-w-3xl">
              Custom software and applications built for scale and security.
            </p>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-charcoal mb-6">Overview</h2>
                <p className="text-secondary leading-relaxed text-lg mb-6">
                  Our development team builds user-friendly, secure, and maintainable software tailored to your requirements — from single-purpose utilities to enterprise-grade platforms.
                </p>

                <h3 className="text-2xl font-bold text-charcoal mb-4">Key Services</h3>
                <ul className="space-y-3 text-secondary">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>Web application development (React / Next.js / Node)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>Mobile application development (iOS & Android)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>API design & integration</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>Maintenance & support</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-charcoal mb-4">Our Process</h3>
                <div className="space-y-4">
                  <div className="card">
                    <h4 className="font-semibold text-charcoal mb-2">1. Discovery & Planning</h4>
                    <p className="text-secondary text-sm">Understanding your needs and defining project scope.</p>
                  </div>
                  <div className="card">
                    <h4 className="font-semibold text-charcoal mb-2">2. Design & Prototyping</h4>
                    <p className="text-secondary text-sm">Creating user-friendly interfaces and workflows.</p>
                  </div>
                  <div className="card">
                    <h4 className="font-semibold text-charcoal mb-2">3. Development & Testing</h4>
                    <p className="text-secondary text-sm">Building robust code with comprehensive testing.</p>
                  </div>
                  <div className="card">
                    <h4 className="font-semibold text-charcoal mb-2">4. Deployment & Support</h4>
                    <p className="text-secondary text-sm">Launching your solution with ongoing maintenance.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-charcoal mb-4">Benefits</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold text-charcoal mb-2">Tailored Features</h4>
                  <p className="text-secondary text-sm">Match business goals precisely</p>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-2">Scalable Architecture</h4>
                  <p className="text-secondary text-sm">Grow with your business</p>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-2">Secure & Compliant</h4>
                  <p className="text-secondary text-sm">Industry-standard security</p>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Button href="/contact" variant="primary">
                Request a Development Quote
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
