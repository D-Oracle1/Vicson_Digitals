import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import { FaCode, FaLightbulb, FaNetworkWired, FaServer, FaDatabase, FaMobileAlt, FaBroadcastTower } from 'react-icons/fa';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ICT Services — Software, Consultancy, Networks | Vicson Digitals Ltd',
  description: 'Explore our range of ICT solutions: software development, systems integration, network & database management, web & mobile apps, and digital communication services.',
  keywords: 'ICT services, software development, IT consultancy, systems integration, network solutions, database management',
};

export default function ServicesPage() {
  const services = [
    {
      title: 'Software Development',
      description: 'Custom software and applications built for scale and security.',
      icon: FaCode,
      href: '/services/software-development',
    },
    {
      title: 'IT Consultancy',
      description: 'Strategy, audits and digital transformation roadmaps.',
      icon: FaLightbulb,
      href: '/services/it-consultancy',
    },
    {
      title: 'Systems Integration',
      description: 'Connect legacy systems and new platforms for smooth operations.',
      icon: FaNetworkWired,
      href: '/services/systems-integration',
    },
    {
      title: 'Network Solutions',
      description: 'Design, deploy and maintain secure networks.',
      icon: FaServer,
      href: '/services/network-solutions',
    },
    {
      title: 'Database Management',
      description: 'Robust data platforms and backup strategies.',
      icon: FaDatabase,
      href: '/services/database-management',
    },
    {
      title: 'Web & Mobile Development',
      description: 'User-friendly applications for web and mobile platforms.',
      icon: FaMobileAlt,
      href: '/services/web-mobile-development',
    },
    {
      title: 'Digital Communications',
      description: 'Corporate email, mass messaging, and media solutions.',
      icon: FaBroadcastTower,
      href: '/services/digital-communications',
    },
  ];

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-charcoal via-secondary to-charcoal text-white py-20">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              We deliver a full-stack of ICT solutions tailored to your business needs. Explore our services and request a custom quote.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <ServiceCard
                  key={index}
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  href={service.href}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
                Why Choose Our Services
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card text-center">
                <div className="text-4xl mb-4">✓</div>
                <h3 className="text-xl font-semibold text-charcoal mb-2">Tailored Solutions</h3>
                <p className="text-secondary">
                  Custom features that match your specific business goals and requirements.
                </p>
              </div>

              <div className="card text-center">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-semibold text-charcoal mb-2">Scalable Architecture</h3>
                <p className="text-secondary">
                  Solutions built to grow with your business, from startup to enterprise.
                </p>
              </div>

              <div className="card text-center">
                <div className="text-4xl mb-4">🔒</div>
                <h3 className="text-xl font-semibold text-charcoal mb-2">Secure & Compliant</h3>
                <p className="text-secondary">
                  Industry-standard security practices and regulatory compliance.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
