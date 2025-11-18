'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import AdminLayout from '@/components/AdminLayout';
import { formatDate } from '@/lib/utils';

export default function AdminMessagesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/admin/login');
    } else if (session) {
      fetchMessages();
    }
  }, [status, session, router]);

  const fetchMessages = async () => {
    try {
      const response = await fetch('/api/messages');
      const data = await response.json();
      setMessages(data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await fetch(`/api/messages/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      fetchMessages();
    } catch (error) {
      console.error('Error updating message:', error);
    }
  };

  const deleteMessage = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;

    try {
      await fetch(`/api/messages/${id}`, { method: 'DELETE' });
      fetchMessages();
    } catch (error) {
      console.error('Error deleting message:', error);
    }
  };

  if (status === 'loading' || loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!session) return null;

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold text-charcoal mb-8">Contact Messages</h1>

        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="bg-white rounded-xl shadow-card p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-charcoal">{message.name}</h3>
                  <p className="text-sm text-secondary">{message.email}</p>
                  {message.phone && <p className="text-sm text-secondary">{message.phone}</p>}
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={message.status}
                    onChange={(e) => updateStatus(message.id, e.target.value)}
                    className="text-sm border border-gray-300 rounded px-2 py-1"
                  >
                    <option value="NEW">New</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="CLOSED">Closed</option>
                  </select>
                  <button
                    onClick={() => deleteMessage(message.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {message.serviceInterest && (
                <p className="text-sm text-secondary mb-2">
                  <strong>Service Interest:</strong> {message.serviceInterest}
                </p>
              )}

              <p className="text-secondary mb-4">{message.message}</p>

              <p className="text-xs text-accentGray">
                Received: {formatDate(message.receivedAt)}
              </p>
            </div>
          ))}

          {messages.length === 0 && (
            <div className="bg-white rounded-xl shadow-card p-12 text-center">
              <p className="text-secondary">No messages yet.</p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
