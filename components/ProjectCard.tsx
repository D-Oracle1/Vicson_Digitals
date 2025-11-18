import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface ProjectCardProps {
  title: string;
  client: string;
  industry: string;
  image?: string;
  slug: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, client, industry, image, slug }) => {
  return (
    <Link href={`/portfolio/${slug}`}>
      <div className="card group cursor-pointer overflow-hidden p-0">
        <div className="relative h-48 bg-gray-200">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
              <span className="text-4xl font-bold text-primary/20">{title.charAt(0)}</span>
            </div>
          )}
        </div>
        <div className="p-6">
          <h3 className="text-xl font-semibold text-charcoal group-hover:text-primary transition-colors mb-2">
            {title}
          </h3>
          <p className="text-secondary text-sm">
            <span className="font-medium">Client:</span> {client}
          </p>
          <p className="text-secondary text-sm">
            <span className="font-medium">Industry:</span> {industry}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
