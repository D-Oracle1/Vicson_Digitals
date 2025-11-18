'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import { FaHome, FaServicestack, FaProjectDiagram, FaBlog, FaUsers, FaEnvelope, FaCog, FaSignOutAlt, FaComments } from 'react-icons/fa';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session } = useSession();

  const navItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: FaHome },
    { name: 'Services', href: '/admin/services', icon: FaServicestack },
    { name: 'Projects', href: '/admin/projects', icon: FaProjectDiagram },
    { name: 'Blog Posts', href: '/admin/blog', icon: FaBlog },
    { name: 'Testimonials', href: '/admin/testimonials', icon: FaComments },
    { name: 'Team Members', href: '/admin/team', icon: FaUsers },
    { name: 'Messages', href: '/admin/messages', icon: FaEnvelope },
    { name: 'Settings', href: '/admin/settings', icon: FaCog },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="fixed top-0 left-0 h-full w-64 bg-charcoal text-white p-6 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold font-poppins">
            <span className="text-primary">VICSON</span>
            <br />
            <span className="text-white text-lg">Admin Panel</span>
          </h1>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-gray-300 hover:bg-secondary hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 pt-8 border-t border-gray-700">
          <div className="px-4 mb-4">
            <p className="text-sm text-gray-400">Logged in as</p>
            <p className="text-white font-medium">{session?.user?.email}</p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: '/admin/login' })}
            className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition-colors w-full"
          >
            <FaSignOutAlt size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        {children}
      </main>
    </div>
  );
}
