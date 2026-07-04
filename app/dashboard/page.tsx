'use client';

import Link from 'next/link';
import { Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

interface Task {
  id: string;
  goal: string;
  category: string;
  created_at: string;
  result: string;
}

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseAnonKey) {
          setLoading(false);
          return;
        }

        const supabase = createClient(supabaseUrl, supabaseAnonKey);
        const { data, error } = await supabase
          .from('tasks')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(5);

        if (error) throw error;
        setTasks(data || []);
      } catch (error) {
        console.error('Failed to fetch tasks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div style={{ padding: '24px 32px', maxWidth: '1400px', margin: '0 auto', background: '#000' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>Welcome back</h1>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.65)' }}>Ready to accomplish your next goal?</p>
      </div>

      {/* New Task CTA */}
      <div style={{ marginBottom: '32px' }}>
        <Link
          href="/dashboard/new-task"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 24px',
            background: 'rgba(255,255,255,0.2)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '8px',
            color: '#ffffff',
            fontWeight: 600,
            textDecoration: 'none',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          <Plus style={{ width: '20px', height: '20px' }} />
          Create New Task
        </Link>
      </div>

      {/* Recent Tasks */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#ffffff' }}>Recent Tasks</h2>
          <Link
            href="/dashboard/tasks"
            style={{ color: '#ffffff', fontWeight: 500, textDecoration: 'none', fontSize: '14px' }}
          >
            View All
          </Link>
        </div>

        {loading ? (
          <div style={{
            background: '#ffffff',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '32px',
            textAlign: 'center',
          }}>
            <p style={{ color: 'rgba(0,0,0,0.65)', fontSize: '14px' }}>Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div style={{
            background: '#ffffff',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.1)',
            padding: '32px',
            textAlign: 'center',
          }}>
            <p style={{ color: 'rgba(0,0,0,0.65)', fontSize: '14px', marginBottom: '16px' }}>No tasks yet</p>
            <Link
              href="/dashboard/new-task"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                background: 'rgba(255,255,255,0.2)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
                color: '#ffffff',
                fontWeight: 600,
                textDecoration: 'none',
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              <Plus style={{ width: '16px', height: '16px' }} />
              Create Your First Task
            </Link>
          </div>
        ) : (
          <div style={{
            background: '#ffffff',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.1)',
            overflow: 'hidden',
          }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.1)', background: 'rgba(0,0,0,0.05)' }}>
                    <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '13px', fontWeight: 600, color: '#000' }}>
                      Goal
                    </th>
                    <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '13px', fontWeight: 600, color: '#000' }}>
                      Category
                    </th>
                    <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '13px', fontWeight: 600, color: '#000' }}>
                      Date
                    </th>
                    <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '13px', fontWeight: 600, color: '#000' }}>
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr
                      key={task.id}
                      style={{
                        borderBottom: '1px solid rgba(0,0,0,0.05)',
                      }}
                    >
                      <td style={{ padding: '16px 24px', fontSize: '13px', color: '#000', fontWeight: 500, maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {task.goal}
                      </td>
                      <td style={{ padding: '16px 24px', fontSize: '13px', color: 'rgba(0,0,0,0.65)', textTransform: 'capitalize' }}>
                        {task.category}
                      </td>
                      <td style={{ padding: '16px 24px', fontSize: '13px', color: 'rgba(0,0,0,0.65)' }}>
                        {formatDate(task.created_at)}
                      </td>
                      <td style={{ padding: '16px 24px', fontSize: '13px' }}>
                        <button
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'rgba(0,0,0,0.65)',
                            cursor: 'pointer',
                            padding: 0,
                          }}
                        >
                          <Trash2 style={{ width: '16px', height: '16px' }} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
