import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import ServiceCard from '@/components/ServiceCard';
import ProjectCard from '@/components/ProjectCard';
import TestimonialCard from '@/components/TestimonialCard';
import { FaCode, FaLightbulb, FaNetworkWired, FaServer, FaDatabase, FaMobileAlt, FaBroadcastTower } from 'react-icons/fa';
import { prisma } from '@/lib/prisma';

export const revalidate = 60; // Revalidate every 60 seconds

async function getHomeData() {
  try {
    const [projects, testimonials] = await Promise.all([
      prisma.project.findMany({
        where: { published: true, featured: true },
        take: 3,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.testimonial.findMany({
        where: { published: true },
        take: 3,
        orderBy: { order: 'asc' },
      }),
    ]);

    return { projects, testimonials };
  } catch (error) {
    console.error('Error fetching home data:', error);
    return { projects: [], testimonials: [] };
  }
}

export default async function HomePage() {
  const { projects, testimonials } = await getHomeData();

  const services = [
    {
      title: 'Software Development',
      description: 'Scalable web and mobile applications built to spec.',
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
      description: 'Custom applications for web and mobile platforms.',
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

  const stats = [
    { label: 'Projects Delivered', value: '20+' },
    { label: 'Years Experience', value: '15+' },
    { label: 'Satisfied Clients', value: '50+' },
    { label: 'Team Members', value: '10+' },
  ];

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-charcoal via-secondary to-charcoal text-white section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Drive your digital transformation with confidence
                </h1>
                <p className="text-xl text-gray-200 leading-relaxed">
                  Custom software, reliable network systems, and expert IT consultancy for measurable results.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button href="/contact" variant="primary">
                    Request a Service
                  </Button>
                  <Button href="/contact" variant="outline" className="border-white text-white hover:bg-white hover:text-charcoal">
                    Contact Support
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                  <h3 className="text-2xl font-bold mb-4 text-primary">
                    Driven by Innovation. Defined by Excellence.
                  </h3>
                  <p className="text-gray-200 leading-relaxed">
                    We provide professional ICT services — software development, IT consultancy, systems integration, database & network solutions for businesses, institutions, and government.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-white py-12 border-b">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-secondary font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Do Section */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
                What We Do
              </h2>
              <p className="text-lg text-secondary max-w-3xl mx-auto leading-relaxed">
                Vicson Digitals Ltd delivers ICT solutions that combine strategic thinking and technical excellence. From bespoke software to nationwide network deployments, we turn ideas into secure, scalable systems.
              </p>
            </div>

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

            <div className="text-center mt-12">
              <Button href="/services" variant="primary">
                View All Services
              </Button>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
                Why Choose Us
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-3xl">✓</span>
                </div>
                <h3 className="text-xl font-semibold text-charcoal">Proven Expertise</h3>
                <p className="text-secondary leading-relaxed">
                  Experienced developers, engineers, and strategists delivering quality solutions.
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-3xl">🔒</span>
                </div>
                <h3 className="text-xl font-semibold text-charcoal">Government & Corporate-ready</h3>
                <p className="text-secondary leading-relaxed">
                  Compliance-aware, secure implementations for all sectors.
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-3xl">📊</span>
                </div>
                <h3 className="text-xl font-semibold text-charcoal">Outcome-driven</h3>
                <p className="text-secondary leading-relaxed">
                  Solutions built to deliver measurable benefits for your business.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Latest Projects Section */}
        {projects.length > 0 && (
          <section className="section-padding bg-gray-50">
            <div className="container-custom">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
                  Latest Projects
                </h2>
                <p className="text-lg text-secondary max-w-2xl mx-auto">
                  Explore our recent work and see how we deliver impactful ICT solutions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    title={project.title}
                    client={project.client}
                    industry={project.industry}
                    image={project.images[0]}
                    slug={project.slug}
                  />
                ))}
              </div>

              <div className="text-center mt-12">
                <Button href="/portfolio" variant="primary">
                  View All Projects
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* Testimonials Section */}
        {testimonials.length > 0 && (
          <section className="section-padding bg-white">
            <div className="container-custom">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
                  What Our Clients Say
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((testimonial) => (
                  <TestimonialCard
                    key={testimonial.id}
                    clientName={testimonial.clientName}
                    role={testimonial.role}
                    organization={testimonial.organization}
                    quote={testimonial.quote}
                    image={testimonial.image}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="section-padding bg-primary text-white">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss your project and explore how we can help you achieve your digital goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="secondary" className="bg-white text-primary hover:bg-gray-100">
                Get Started
              </Button>
              <Button href="/services" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                Explore Services
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
