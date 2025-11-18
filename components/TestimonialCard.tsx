import React from 'react';
import Image from 'next/image';
import { FaQuoteLeft } from 'react-icons/fa';

interface TestimonialCardProps {
  clientName: string;
  role: string;
  organization: string;
  quote: string;
  image?: string | null;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  clientName,
  role,
  organization,
  quote,
  image,
}) => {
  return (
    <div className="card">
      <FaQuoteLeft className="text-3xl text-primary/20 mb-4" />
      <p className="text-secondary italic mb-6 leading-relaxed">{quote}</p>
      <div className="flex items-center">
        {image ? (
          <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
            <Image src={image} alt={clientName} fill className="object-cover" />
          </div>
        ) : (
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
            <span className="text-primary font-semibold text-lg">
              {clientName.charAt(0)}
            </span>
          </div>
        )}
        <div>
          <p className="font-semibold text-charcoal">{clientName}</p>
          <p className="text-sm text-secondary">
            {role}, {organization}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
