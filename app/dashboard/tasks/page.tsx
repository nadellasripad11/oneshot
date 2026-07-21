'use client';

import { useState, useEffect } from 'react';
import { Search, Trash2, Download } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import { Plus } from 'lucide-react';

interface Task {
  id: string;
  goal: string;
  category: string;
  created_at: string;
  result: string;
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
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
          .order('created_at', { ascending: false });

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
    return new Date(dateString).toLocaleString();
  };

  const filteredTasks = tasks.filter((task) =>
    task.goal.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const downloadTask = (goal: string, result: string) => {
    const element = document.createElement('a');
    const file = new Blob([result], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${goal.substring(0, 30)}-${Date.now()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const deleteTask = async (id: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      if (!supabaseUrl || !supabaseAnonKey) return;

      const supabase = createClient(supabaseUrl, supabaseAnonKey);
      const { error } = await supabase.from('tasks').delete().eq('id', id);

      if (error) throw error;
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (error) {
      console.error('Failed to delete task:', error);
      alert('Failed to delete task');
    }
  };

  return (
    <div style={{ padding: '24px 32px', maxWidth: '1400px', margin: '0 auto', background: '#000' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>All Tasks</h1>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.65)' }}>Browse and download all your completed tasks.</p>
      </div>

      {/* Search */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ position: 'relative' }}>
          <Search style={{ position: 'absolute', left: '16px', top: '12px', width: '20px', height: '20px', color: 'rgba(255,255,255,0.65)' }} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              paddingLeft: '40px',
              paddingRight: '16px',
              paddingTop: '10px',
              paddingBottom: '10px',
              background: '#ffffff',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              color: '#000',
              fontSize: '14px',
            }}
          />
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '48px 0' }}>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '14px' }}>Loading tasks...</p>
        </div>
      ) : filteredTasks.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '48px',
          background: '#ffffff',
          borderRadius: '8px',
          border: '1px solid rgba(255,255,255,0.1)',
        }}>
          <p style={{ color: 'rgba(0,0,0,0.65)', marginBottom: '16px', fontSize: '14px' }}>
            {tasks.length === 0 ? 'No tasks yet' : 'No tasks match your search'}
          </p>
          {tasks.length === 0 && (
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
          )}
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
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.map((task) => (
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
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <button
                          onClick={() => downloadTask(task.goal, task.result)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'rgba(0,0,0,0.65)',
                            cursor: 'pointer',
                            padding: 0,
                          }}
                        >
                          <Download style={{ width: '16px', height: '16px' }} />
                        </button>
                        <button
                          onClick={() => deleteTask(task.id)}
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
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
