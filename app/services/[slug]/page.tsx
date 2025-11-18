import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import { notFound } from 'next/navigation';

// Service data
const servicesData: Record<string, any> = {
  'it-consultancy': {
    title: 'IT Consultancy Services',
    subtitle: 'Strategic IT planning and digital transformation guidance',
    description: 'Our consultancy services help you make informed technology decisions, optimize IT infrastructure, and plan successful digital transformation initiatives.',
    keyServices: [
      'IT strategy development',
      'Technology audits & assessments',
      'Digital transformation roadmaps',
      'Vendor selection & management',
    ],
  },
  'systems-integration': {
    title: 'Systems Integration Services',
    subtitle: 'Seamlessly connect your business systems',
    description: 'We integrate disparate systems and applications to create unified, efficient workflows across your organization.',
    keyServices: [
      'Legacy system integration',
      'API development & integration',
      'Data migration & synchronization',
      'Enterprise application integration',
    ],
  },
  'network-solutions': {
    title: 'Network Solutions',
    subtitle: 'Secure and reliable network infrastructure',
    description: 'Design, deployment, and maintenance of robust network infrastructure that keeps your business connected.',
    keyServices: [
      'Network design & architecture',
      'LAN/WAN implementation',
      'Network security & monitoring',
      'Wireless solutions',
    ],
  },
  'database-management': {
    title: 'Database Management Services',
    subtitle: 'Reliable data storage and management',
    description: 'Professional database design, administration, and optimization services for secure and efficient data management.',
    keyServices: [
      'Database design & implementation',
      'Performance tuning & optimization',
      'Backup & disaster recovery',
      'Database security & compliance',
    ],
  },
  'web-mobile-development': {
    title: 'Web & Mobile Application Development',
    subtitle: 'Cross-platform applications for modern users',
    description: 'Build engaging web and mobile applications that provide exceptional user experiences across all devices.',
    keyServices: [
      'Responsive web applications',
      'Native iOS & Android apps',
      'Progressive Web Apps (PWA)',
      'Cross-platform development',
    ],
  },
  'digital-communications': {
    title: 'Digital Communication Services',
    subtitle: 'Corporate communication solutions',
    description: 'Comprehensive digital communication services including email systems, messaging platforms, and media solutions.',
    keyServices: [
      'Corporate email solutions',
      'Mass messaging systems',
      'VoIP & video conferencing',
      'Digital media management',
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const service = servicesData[params.slug];

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: `${service.title} — Vicson Digitals Ltd`,
    description: service.description,
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = servicesData[params.slug];

  if (!service) {
    notFound();
  }

  return (
    <>
      <Header />
      <main>
        <section className="bg-gradient-to-br from-charcoal via-secondary to-charcoal text-white py-20">
          <div className="container-custom">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.title}</h1>
            <p className="text-xl text-gray-200 max-w-3xl">{service.subtitle}</p>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-charcoal mb-6">Overview</h2>
                <p className="text-secondary leading-relaxed text-lg mb-6">
                  {service.description}
                </p>

                <h3 className="text-2xl font-bold text-charcoal mb-4">Key Services</h3>
                <ul className="space-y-3 text-secondary">
                  {service.keyServices.map((item: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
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
                    <h4 className="font-semibold text-charcoal mb-2">2. Design & Strategy</h4>
                    <p className="text-secondary text-sm">Creating comprehensive plans and technical designs.</p>
                  </div>
                  <div className="card">
                    <h4 className="font-semibold text-charcoal mb-2">3. Implementation</h4>
                    <p className="text-secondary text-sm">Executing the plan with precision and expertise.</p>
                  </div>
                  <div className="card">
                    <h4 className="font-semibold text-charcoal mb-2">4. Support & Optimization</h4>
                    <p className="text-secondary text-sm">Ongoing support and continuous improvement.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-charcoal mb-4">Benefits</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold text-charcoal mb-2">Expert Team</h4>
                  <p className="text-secondary text-sm">Experienced professionals</p>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-2">Proven Methods</h4>
                  <p className="text-secondary text-sm">Industry best practices</p>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal mb-2">Measurable Results</h4>
                  <p className="text-secondary text-sm">Clear ROI and outcomes</p>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Button href="/contact" variant="primary">
                Request a Quote
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
