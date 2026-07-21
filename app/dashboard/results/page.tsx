'use client';

import { useEffect, useState } from 'react';
import { Download, Trash2, Copy } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import { Plus } from 'lucide-react';

interface SavedResult {
  id: string;
  goal: string;
  category: string;
  result: string;
  created_at: string;
}

export default function ResultsPage() {
  const [results, setResults] = useState<SavedResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const fetchResults = async () => {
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
        setResults(data || []);
      } catch (error) {
        console.error('Failed to fetch results:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  const copyResult = (id: string, result: string) => {
    navigator.clipboard.writeText(result);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const downloadResult = (goal: string, result: string) => {
    const element = document.createElement('a');
    const file = new Blob([result], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${goal.substring(0, 30)}-${Date.now()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const deleteResult = async (id: string) => {
    if (!confirm('Are you sure you want to delete this result?')) return;

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      if (!supabaseUrl || !supabaseAnonKey) return;

      const supabase = createClient(supabaseUrl, supabaseAnonKey);
      const { error } = await supabase.from('tasks').delete().eq('id', id);

      if (error) throw error;
      setResults(results.filter((r) => r.id !== id));
    } catch (error) {
      console.error('Failed to delete result:', error);
      alert('Failed to delete result');
    }
  };

  return (
    <div style={{ padding: '24px 32px', maxWidth: '1400px', margin: '0 auto', background: '#000' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>Saved Results</h1>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.65)' }}>All your completed tasks</p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '48px 0' }}>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '14px' }}>Loading results...</p>
        </div>
      ) : results.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '48px',
          background: '#ffffff',
          borderRadius: '8px',
          border: '1px solid rgba(255,255,255,0.1)',
        }}>
          <p style={{ color: 'rgba(0,0,0,0.65)', marginBottom: '16px', fontSize: '14px' }}>No results yet</p>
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {results.map((result) => (
            <div
              key={result.id}
              style={{
                background: '#ffffff',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '24px',
              }}
            >
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#000', marginBottom: '8px' }}>
                {result.goal}
              </h3>
              <p style={{ fontSize: '12px', color: 'rgba(0,0,0,0.65)', marginBottom: '16px', textTransform: 'capitalize' }}>
                {result.category}
              </p>

              <div
                style={{
                  background: '#f5f5f5',
                  borderRadius: '6px',
                  padding: '16px',
                  marginBottom: '16px',
                  maxHeight: '240px',
                  overflowY: 'auto',
                  whiteSpace: 'pre-wrap',
                  fontSize: '13px',
                  color: '#000',
                  lineHeight: 1.6,
                }}
              >
                {result.result}
              </div>

              <p style={{ fontSize: '11px', color: 'rgba(0,0,0,0.5)', marginBottom: '16px' }}>
                {new Date(result.created_at).toLocaleString()}
              </p>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => copyResult(result.id, result.result)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    fontWeight: 600,
                    fontSize: '12px',
                    border: 'none',
                    cursor: 'pointer',
                    background: copied === result.id ? '#10b981' : 'rgba(0,0,0,0.05)',
                    color: copied === result.id ? '#ffffff' : '#000',
                    transition: 'all 0.2s',
                  }}
                >
                  <Copy style={{ width: '14px', height: '14px' }} />
                  {copied === result.id ? 'Copied!' : 'Copy'}
                </button>
                <button
                  onClick={() => downloadResult(result.goal, result.result)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 12px',
                    border: '1px solid rgba(0,0,0,0.1)',
                    borderRadius: '6px',
                    color: '#000',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '12px',
                    background: 'transparent',
                  }}
                >
                  <Download style={{ width: '14px', height: '14px' }} />
                  Download
                </button>
                <button
                  onClick={() => deleteResult(result.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 12px',
                    border: '1px solid rgba(0,0,0,0.1)',
                    borderRadius: '6px',
                    color: 'rgba(0,0,0,0.65)',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '12px',
                    background: 'transparent',
                    marginLeft: 'auto',
                  }}
                >
                  <Trash2 style={{ width: '14px', height: '14px' }} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
