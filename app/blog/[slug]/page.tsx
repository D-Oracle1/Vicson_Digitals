import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import { formatDate } from '@/lib/utils';
import { notFound } from 'next/navigation';

export const revalidate = 60;

async function getBlogPost(slug: string) {
  try {
    return await prisma.blogPost.findUnique({
      where: { slug },
      include: {
        author: {
          select: {
            username: true,
            email: true,
          },
        },
      },
    });
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return null;
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getBlogPost(params.slug);

  if (!post) {
    return { title: 'Post Not Found' };
  }

  return {
    title: post.seoTitle || `${post.title} — Vicson Digitals Ltd Blog`,
    description: post.seoDescription || post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getBlogPost(params.slug);

  if (!post || !post.published) {
    notFound();
  }

  return (
    <>
      <Header />
      <main>
        <article>
          {post.heroImage && (
            <div className="relative h-96 w-full">
              <Image
                src={post.heroImage}
                alt={post.title}
                fill
                className="object-cover"
              />
            </div>
          )}

          <section className="section-padding bg-white">
            <div className="container-custom max-w-4xl">
              <div className="mb-8">
                <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
                  {post.title}
                </h1>
                <div className="flex items-center gap-4 text-secondary">
                  <span>By {post.author.username}</span>
                  <span>•</span>
                  <span>{formatDate(post.publishDate)}</span>
                </div>
                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {post.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div
                className="prose prose-lg max-w-none prose-headings:text-charcoal prose-p:text-secondary prose-a:text-primary"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
