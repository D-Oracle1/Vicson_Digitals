'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import AdminLayout from '@/components/AdminLayout';
import { FaServicestack, FaProjectDiagram, FaBlog, FaEnvelope } from 'react-icons/fa';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState({
    services: 0,
    projects: 0,
    blogPosts: 0,
    messages: 0,
  });

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetchStats();
    }
  }, [session]);

  const fetchStats = async () => {
    try {
      const [services, projects, blog, messages] = await Promise.all([
        fetch('/api/services').then(r => r.json()),
        fetch('/api/projects').then(r => r.json()),
        fetch('/api/blog').then(r => r.json()),
        fetch('/api/messages').then(r => r.json()),
      ]);

      setStats({
        services: services.length,
        projects: projects.length,
        blogPosts: blog.length,
        messages: messages.filter((m: any) => m.status === 'NEW').length,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  if (status === 'loading') {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!session) {
    return null;
  }

  const statCards = [
    { label: 'Total Services', value: stats.services, icon: FaServicestack, color: 'bg-blue-500' },
    { label: 'Total Projects', value: stats.projects, icon: FaProjectDiagram, color: 'bg-green-500' },
    { label: 'Blog Posts', value: stats.blogPosts, icon: FaBlog, color: 'bg-purple-500' },
    { label: 'New Messages', value: stats.messages, icon: FaEnvelope, color: 'bg-red-500' },
  ];

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold text-charcoal mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-secondary text-sm mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-charcoal">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-card p-6">
            <h2 className="text-xl font-bold text-charcoal mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <a href="/admin/services" className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <p className="font-medium text-charcoal">Manage Services</p>
                <p className="text-sm text-secondary">Add or edit service offerings</p>
              </a>
              <a href="/admin/projects" className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <p className="font-medium text-charcoal">Manage Projects</p>
                <p className="text-sm text-secondary">Showcase your portfolio</p>
              </a>
              <a href="/admin/blog" className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <p className="font-medium text-charcoal">Create Blog Post</p>
                <p className="text-sm text-secondary">Share insights and news</p>
              </a>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-card p-6">
            <h2 className="text-xl font-bold text-charcoal mb-4">Welcome</h2>
            <p className="text-secondary mb-4">
              Welcome to the Vicson Digitals CMS. Use the sidebar to navigate through different sections and manage your website content.
            </p>
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <p className="text-sm text-primary">
                <strong>Tip:</strong> Always preview your changes before publishing to ensure everything looks perfect.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
