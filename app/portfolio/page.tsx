import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectCard from '@/components/ProjectCard';
import { prisma } from '@/lib/prisma';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio — Projects by Vicson Digitals Ltd',
  description: 'Case studies and projects showcasing our software, integration, and digital transformation work with businesses and institutions.',
};

export const revalidate = 60;

async function getProjects() {
  try {
    return await prisma.project.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
}

export default async function PortfolioPage() {
  const projects = await getProjects();

  return (
    <>
      <Header />
      <main>
        <section className="bg-gradient-to-br from-charcoal via-secondary to-charcoal text-white py-20">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Work</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              View case studies and projects that demonstrate how we deliver impactful ICT solutions.
            </p>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom">
            {projects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    title={project.title}
                    client={project.client}
                    industry={project.industry}
                    image={project.images[0]}
                    slug={project.slug}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-secondary text-lg">No projects available at the moment. Check back soon!</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
