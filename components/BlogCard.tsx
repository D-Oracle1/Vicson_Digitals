import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';

interface BlogCardProps {
  title: string;
  excerpt: string;
  author: string;
  publishDate: Date;
  heroImage?: string | null;
  slug: string;
}

const BlogCard: React.FC<BlogCardProps> = ({
  title,
  excerpt,
  author,
  publishDate,
  heroImage,
  slug,
}) => {
  return (
    <Link href={`/blog/${slug}`}>
      <div className="card group cursor-pointer overflow-hidden p-0 h-full">
        <div className="relative h-48 bg-gray-200">
          {heroImage ? (
            <Image
              src={heroImage}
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
          <h3 className="text-xl font-semibold text-charcoal group-hover:text-primary transition-colors mb-2 line-clamp-2">
            {title}
          </h3>
          <p className="text-secondary text-sm mb-4 line-clamp-3">
            {excerpt}
          </p>
          <div className="flex items-center justify-between text-xs text-accentGray">
            <span>{author}</span>
            <span>{formatDate(publishDate)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
