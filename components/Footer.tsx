'use client';

import Link from 'next/link';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold font-poppins mb-4">
              <span className="text-primary">VICSON</span> DIGITALS
            </h3>
            <p className="text-gray-300 mb-4">
              Driven by Innovation. Defined by Excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <FaLinkedin size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold font-poppins mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-300 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/portfolio" className="text-gray-300 hover:text-primary transition-colors">Portfolio</Link></li>
              <li><Link href="/blog" className="text-gray-300 hover:text-primary transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold font-poppins mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li><Link href="/services/software-development" className="text-gray-300 hover:text-primary transition-colors">Software Development</Link></li>
              <li><Link href="/services/it-consultancy" className="text-gray-300 hover:text-primary transition-colors">IT Consultancy</Link></li>
              <li><Link href="/services/systems-integration" className="text-gray-300 hover:text-primary transition-colors">Systems Integration</Link></li>
              <li><Link href="/services/network-solutions" className="text-gray-300 hover:text-primary transition-colors">Network Solutions</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold font-poppins mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-primary mr-2 mt-1 flex-shrink-0" />
                <span className="text-gray-300">48, Obi Wali Road, Rumuigbo, Port Harcourt</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-primary mr-2 flex-shrink-0" />
                <a href="mailto:vicsondigitalsltd@gmail.com" className="text-gray-300 hover:text-primary transition-colors">
                  vicsondigitalsltd@gmail.com
                </a>
              </li>
              <li className="flex items-center">
                <FaPhone className="text-primary mr-2 flex-shrink-0" />
                <a href="tel:09164608556" className="text-gray-300 hover:text-primary transition-colors">
                  09164608556
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            &copy; {currentYear} Vicson Digitals Ltd. All rights reserved. | RC: 8747756
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
