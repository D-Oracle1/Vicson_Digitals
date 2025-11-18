import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';

export const revalidate = 60;

async function getProject(slug: string) {
  try {
    return await prisma.project.findUnique({
      where: { slug },
    });
  } catch (error) {
    console.error('Error fetching project:', error);
    return null;
  }
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const project = await getProject(params.slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: `${project.title} — Vicson Digitals Ltd Portfolio`,
    description: project.seoDescription || project.challenge.substring(0, 160),
  };
}

export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = await getProject(params.slug);

  if (!project || !project.published) {
    notFound();
  }

  return (
    <>
      <Header />
      <main>
        <section className="bg-gradient-to-br from-charcoal via-secondary to-charcoal text-white py-20">
          <div className="container-custom">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
            <div className="flex flex-wrap gap-4 text-gray-200">
              <span><strong>Client:</strong> {project.client}</span>
              <span>•</span>
              <span><strong>Industry:</strong> {project.industry}</span>
              <span>•</span>
              <span><strong>Timeline:</strong> {project.timeline}</span>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom">
            {project.images.length > 0 && (
              <div className="mb-12">
                <div className="relative h-96 rounded-2xl overflow-hidden">
                  <Image
                    src={project.images[0]}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-charcoal mb-4">Challenge</h2>
                  <p className="text-secondary leading-relaxed whitespace-pre-wrap">{project.challenge}</p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-charcoal mb-4">Solution</h2>
                  <p className="text-secondary leading-relaxed whitespace-pre-wrap">{project.solution}</p>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-charcoal mb-4">Results</h2>
                  <p className="text-secondary leading-relaxed whitespace-pre-wrap">{project.results}</p>
                </div>
              </div>

              <div>
                <div className="card sticky top-24">
                  <h3 className="text-xl font-bold text-charcoal mb-4">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8">
                    <Button href="/contact" variant="primary" className="w-full">
                      Start a Similar Project
                    </Button>
                  </div>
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
