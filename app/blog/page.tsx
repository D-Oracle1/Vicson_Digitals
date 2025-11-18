import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';
import { prisma } from '@/lib/prisma';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Vicson Digitals Ltd — Insights on ICT & Digital Transformation',
  description: 'Articles, news, and expert insights on software development, IT strategy, and digital transformation.',
};

export const revalidate = 60;

async function getBlogPosts() {
  try {
    return await prisma.blogPost.findMany({
      where: { published: true },
      include: {
        author: {
          select: {
            username: true,
            email: true,
          },
        },
      },
      orderBy: { publishDate: 'desc' },
    });
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <Header />
      <main>
        <section className="bg-gradient-to-br from-charcoal via-secondary to-charcoal text-white py-20">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Insights — Vicson Digitals Blog</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              News, guides, and expert opinions on ICT, security, and digital transformation.
            </p>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom">
            {posts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <BlogCard
                    key={post.id}
                    title={post.title}
                    excerpt={post.excerpt}
                    author={post.author.username}
                    publishDate={post.publishDate}
                    heroImage={post.heroImage}
                    slug={post.slug}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-secondary text-lg">No blog posts available at the moment. Check back soon!</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
