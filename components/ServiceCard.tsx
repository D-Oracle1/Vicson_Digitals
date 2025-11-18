import React from 'react';
import Link from 'next/link';
import { IconType } from 'react-icons';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: IconType;
  href: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon: Icon, href }) => {
  return (
    <Link href={href}>
      <div className="card group cursor-pointer h-full">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
            <Icon className="text-3xl text-primary group-hover:text-white transition-colors duration-300" />
          </div>
          <h3 className="text-xl font-semibold text-charcoal group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-secondary leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;
