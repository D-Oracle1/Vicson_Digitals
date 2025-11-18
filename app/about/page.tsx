import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import Image from 'next/image';
import { FaLightbulb, FaRocket, FaHandshake, FaAward } from 'react-icons/fa';
import { prisma } from '@/lib/prisma';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Vicson Digitals Ltd — Vision & Values',
  description: 'Learn about Vicson Digitals Ltd, our mission to empower digital growth, our core values, and the team behind our innovative ICT solutions.',
  keywords: 'about Vicson Digitals, ICT company Nigeria, digital transformation, IT services Port Harcourt',
};

export const revalidate = 300; // Revalidate every 5 minutes

async function getTeamMembers() {
  try {
    const team = await prisma.teamMember.findMany({
      where: { published: true },
      orderBy: { order: 'asc' },
    });
    return team;
  } catch (error) {
    console.error('Error fetching team members:', error);
    return [];
  }
}

export default async function AboutPage() {
  const team = await getTeamMembers();

  const values = [
    {
      icon: FaLightbulb,
      title: 'Innovation',
      description: 'We embrace new technologies and creative solutions to solve complex problems.',
    },
    {
      icon: FaAward,
      title: 'Excellence',
      description: 'We deliver high-quality solutions that exceed expectations and drive results.',
    },
    {
      icon: FaHandshake,
      title: 'Integrity',
      description: 'We build trust through transparency, honesty, and ethical business practices.',
    },
    {
      icon: FaRocket,
      title: 'Collaboration',
      description: 'We work closely with clients and partners to achieve shared success.',
    },
  ];

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-charcoal via-secondary to-charcoal text-white py-20">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Vicson Digitals Ltd</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Empowering organizations through technology and innovation
            </p>
          </div>
        </section>

        {/* Company Overview */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
                  Who We Are
                </h2>
                <div className="space-y-4 text-secondary leading-relaxed text-lg">
                  <p>
                    Founded to bridge the gap between business goals and technical solutions, Vicson Digitals Ltd is committed to empowering organizations through technology.
                  </p>
                  <p>
                    We offer trusted ICT expertise to private enterprises and government agencies across Nigeria, delivering solutions that drive efficiency, innovation, and growth.
                  </p>
                  <p>
                    Our team of experienced professionals brings together deep technical knowledge with a practical understanding of business needs, ensuring every solution we deliver creates real value.
                  </p>
                </div>
              </div>
              <div className="relative h-96 bg-gray-200 rounded-2xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
                  <span className="text-6xl font-bold text-primary/20">VD</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <span className="text-3xl">👁️</span>
                </div>
                <h3 className="text-2xl font-bold text-charcoal mb-4">Our Vision</h3>
                <p className="text-secondary leading-relaxed text-lg">
                  To be Africa&apos;s leading force in digital transformation, driving innovation and technological empowerment across businesses, institutions, and governments.
                </p>
              </div>

              <div className="card">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <span className="text-3xl">🎯</span>
                </div>
                <h3 className="text-2xl font-bold text-charcoal mb-4">Our Mission</h3>
                <p className="text-secondary leading-relaxed text-lg">
                  To deliver world-class ICT and digital communication solutions that empower growth, efficiency, and creativity — bridging the gap between people and technology.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
                Our Core Values
              </h2>
              <p className="text-lg text-secondary max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className="text-center space-y-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                      <Icon className="text-3xl text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-charcoal">{value.title}</h3>
                    <p className="text-secondary leading-relaxed">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        {team.length > 0 && (
          <section className="section-padding bg-gray-50">
            <div className="container-custom">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
                  Meet Our Team
                </h2>
                <p className="text-lg text-secondary max-w-2xl mx-auto">
                  Experienced professionals dedicated to your success
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {team.map((member) => (
                  <div key={member.id} className="card text-center">
                    <div className="relative w-32 h-32 mx-auto mb-4">
                      {member.photo ? (
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          className="rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-4xl font-bold text-primary">
                            {member.name.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-charcoal mb-1">{member.name}</h3>
                    <p className="text-primary font-medium mb-3">{member.role}</p>
                    <p className="text-secondary text-sm leading-relaxed">{member.bio}</p>
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-4 text-primary hover:text-primary/80 transition-colors"
                      >
                        LinkedIn →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="section-padding bg-primary text-white">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Interested in a Partnership or Project?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Contact us to schedule a consultation and discover how we can help your organization succeed.
            </p>
            <Button href="/contact" variant="secondary" className="bg-white text-primary hover:bg-gray-100">
              Get in Touch
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
