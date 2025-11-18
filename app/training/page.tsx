import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import Card from '@/components/Card';
import { FaCode, FaNetworkWired, FaDatabase, FaLaptopCode, FaUsers } from 'react-icons/fa';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'IT & Digital Training — Vicson Digitals Ltd',
  description: 'Professional ICT training and certification programs covering software, networking, and digital skills for students and staff.',
};

export default function TrainingPage() {
  const programs = [
    {
      icon: FaLaptopCode,
      title: 'Basic IT Essentials',
      description: 'Foundational computer skills for beginners and young learners.',
      duration: '4-6 weeks',
    },
    {
      icon: FaUsers,
      title: 'Microsoft Office Professional',
      description: 'Advanced training in Word, Excel, PowerPoint, and Outlook.',
      duration: '6-8 weeks',
    },
    {
      icon: FaCode,
      title: 'Software Development Bootcamp',
      description: 'Full-stack web and mobile development training programs.',
      duration: '12-16 weeks',
    },
    {
      icon: FaNetworkWired,
      title: 'Networking & Systems Administration',
      description: 'Network setup, management, and cybersecurity fundamentals.',
      duration: '8-10 weeks',
    },
    {
      icon: FaDatabase,
      title: 'Database Management',
      description: 'SQL, database design, and data administration.',
      duration: '6-8 weeks',
    },
    {
      icon: FaUsers,
      title: 'Custom Corporate Training',
      description: 'Tailored training programs for your organization\'s specific needs.',
      duration: 'Flexible',
    },
  ];

  return (
    <>
      <Header />
      <main>
        <section className="bg-gradient-to-br from-charcoal via-secondary to-charcoal text-white py-20">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Training & Capacity Building</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              We run professional ICT training programs for students, staff, and community initiatives — from beginner to advanced levels.
            </p>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-4">
                Training Programs
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programs.map((program, index) => {
                const Icon = program.icon;
                return (
                  <Card key={index}>
                    <div className="flex flex-col space-y-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                        <Icon className="text-3xl text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-charcoal">{program.title}</h3>
                      <p className="text-secondary">{program.description}</p>
                      <div className="text-sm text-primary font-medium">
                        Duration: {program.duration}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-padding bg-gray-50">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-charcoal mb-6">Why Train With Us?</h2>
                <ul className="space-y-4 text-secondary">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>Expert instructors with real-world industry experience</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>Hands-on practical training with live projects</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>Flexible schedules for working professionals and students</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>Certificate of completion for all programs</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>Job placement support and career guidance</span>
                  </li>
                </ul>
              </div>

              <div className="card">
                <h3 className="text-2xl font-bold text-charcoal mb-4">Corporate Training</h3>
                <p className="text-secondary mb-6">
                  We offer customized training programs for organizations looking to upskill their teams. Our corporate training solutions are tailored to your specific business needs and can be delivered on-site or remotely.
                </p>
                <ul className="space-y-2 text-secondary mb-6">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Custom curriculum development</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>On-site or remote delivery</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span>Post-training support</span>
                  </li>
                </ul>
                <Button href="/contact" variant="primary">
                  Request Training Proposal
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-primary text-white">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Learning?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Enroll in our training programs or request a custom corporate training proposal.
            </p>
            <Button href="/contact" variant="secondary" className="bg-white text-primary hover:bg-gray-100">
              Enroll Now
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
