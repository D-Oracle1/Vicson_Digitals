import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact — Vicson Digitals Ltd',
  description: 'Get in touch with Vicson Digitals Ltd for enquiries, proposals, and partnerships. Email: vicsondigitalsltd@gmail.com | Phone: 09164608556',
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-gradient-to-br from-charcoal via-secondary to-charcoal text-white py-20">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Tell us about your project or request a consultation — we&apos;ll respond within 24–48 hours.
            </p>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-bold text-charcoal mb-6">Send Us a Message</h2>
                <ContactForm />
              </div>

              <div className="space-y-6">
                <div className="card">
                  <h3 className="text-2xl font-bold text-charcoal mb-6">Contact Information</h3>

                  <div className="space-y-4">
                    <div className="flex items-start">
                      <FaMapMarkerAlt className="text-primary mr-3 mt-1 flex-shrink-0" size={20} />
                      <div>
                        <h4 className="font-semibold text-charcoal mb-1">Address</h4>
                        <p className="text-secondary text-sm">
                          48, Obi Wali Road, Rumuigbo,<br />
                          Port Harcourt, Rivers State
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <FaEnvelope className="text-primary mr-3 mt-1 flex-shrink-0" size={20} />
                      <div>
                        <h4 className="font-semibold text-charcoal mb-1">Email</h4>
                        <a
                          href="mailto:vicsondigitalsltd@gmail.com"
                          className="text-secondary hover:text-primary transition-colors text-sm"
                        >
                          vicsondigitalsltd@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <FaPhone className="text-primary mr-3 mt-1 flex-shrink-0" size={20} />
                      <div>
                        <h4 className="font-semibold text-charcoal mb-1">Phone</h4>
                        <a
                          href="tel:09164608556"
                          className="text-secondary hover:text-primary transition-colors text-sm"
                        >
                          09164608556
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card bg-gray-50">
                  <h4 className="font-semibold text-charcoal mb-2">Business Hours</h4>
                  <p className="text-secondary text-sm">
                    Monday - Friday: 9:00 AM - 5:00 PM<br />
                    Saturday: 10:00 AM - 2:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>

                <div className="card bg-primary text-white">
                  <h4 className="font-semibold mb-2">RC Number</h4>
                  <p className="text-lg font-bold">8747756</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
