'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Sparkles, Brain, Code, Palette, Briefcase, TrendingUp, BookOpen, Globe } from 'lucide-react';

const goalTypes = [
  { id: 'research', label: 'Research', icon: Brain, color: 'text-blue-600' },
  { id: 'writing', label: 'Writing', icon: Sparkles, color: 'text-purple-600' },
  { id: 'coding', label: 'Coding', icon: Code, color: 'text-green-600' },
  { id: 'design', label: 'Design', icon: Palette, color: 'text-pink-600' },
  { id: 'business', label: 'Business', icon: Briefcase, color: 'text-orange-600' },
  { id: 'marketing', label: 'Marketing', icon: TrendingUp, color: 'text-red-600' },
  { id: 'education', label: 'Education', icon: BookOpen, color: 'text-yellow-600' },
  { id: 'general', label: 'General', icon: Globe, color: 'text-indigo-600' },
];

const exampleGoals = [
  'Build a landing page for my startup',
  'Create a marketing strategy for Q2',
  'Research top 10 competitors',
  'Generate a business plan',
  'Write a sales email sequence',
  'Design a product mockup',
];

export default function NewTaskPage() {
  const router = useRouter();
  const [goal, setGoal] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load template if coming from templates page
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const templatePrompt = sessionStorage.getItem('templatePrompt');
      const templateCategory = sessionStorage.getItem('templateCategory');
      if (templatePrompt) {
        setGoal(templatePrompt);
        sessionStorage.removeItem('templatePrompt');
      }
      if (templateCategory) {
        const categoryMap: Record<string, string> = {
          'Business': 'business',
          'Design': 'design',
          'Sales': 'marketing',
          'Research': 'research',
          'Education': 'education',
          'Marketing': 'marketing',
          'Product': 'general',
        };
        const mappedType = categoryMap[templateCategory];
        if (mappedType) setSelectedType(mappedType);
        sessionStorage.removeItem('templateCategory');
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal.trim()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/execute-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal: goal.trim(),
          category: selectedType,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        if (response.status === 429) {
          throw new Error(errorData.error);
        }
        throw new Error(errorData.error || 'Failed to execute task');
      }

      const data = await response.json();

      // Store the result in sessionStorage to pass to execution page
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('taskResult', JSON.stringify(data));
      }

      // Redirect to execution page
      router.push('/dashboard/executing/1');
    } catch (err) {
      console.error('Task submission error:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
      setIsSubmitting(false);
    }
  };

  const handleExampleClick = (example: string) => {
    setGoal(example);
  };

  return (
    <div style={{ minHeight: '100vh', padding: '48px', maxWidth: '900px', margin: '0 auto', background: '#000' }}>
      {/* Header */}
      <div style={{ marginBottom: '48px' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
          What would you like accomplished?
        </h1>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>
          Describe your goal in plain English. OneShot will handle the rest.
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div style={{ marginBottom: '32px', padding: '16px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.5)', borderRadius: '8px', color: '#ef4444', fontSize: '14px' }}>
          {error}
        </div>
      )}

      {/* Main Input Form */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {/* Goal Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <textarea
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Describe what you need..."
            style={{
              width: '100%',
              padding: '16px 20px',
              background: 'rgba(255,255,255,0.95)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '8px',
              fontSize: '16px',
              color: '#000',
              fontFamily: 'inherit',
              resize: 'vertical',
              minHeight: '200px',
              outline: 'none',
            }}
          />

          {/* Examples */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', fontWeight: 500 }}>Try one of these:</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
              {exampleGoals.map((example, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleExampleClick(example)}
                  style={{
                    padding: '12px 16px',
                    fontSize: '13px',
                    background: 'rgba(0,0,0,0.35)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    color: 'rgba(255,255,255,0.65)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
                    e.currentTarget.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.65)';
                  }}
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Goal Type Selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, color: '#ffffff' }}>
            What type of task is this?
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '12px' }}>
            {goalTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = selectedType === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setSelectedType(type.id)}
                  style={{
                    padding: '16px',
                    borderRadius: '8px',
                    border: isSelected ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.12)',
                    background: isSelected ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.35)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  <Icon style={{ width: '24px', height: '24px', color: isSelected ? '#ffffff' : 'rgba(255,255,255,0.65)' }} />
                  <span style={{ fontSize: '13px', fontWeight: 500, color: isSelected ? '#ffffff' : 'rgba(255,255,255,0.65)' }}>
                    {type.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit Button */}
        <div style={{ display: 'flex', gap: '16px' }}>
          <button
            type="submit"
            disabled={!goal.trim() || isSubmitting}
            style={{
              flex: 1,
              padding: '14px 24px',
              background: !goal.trim() || isSubmitting ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '8px',
              color: '#ffffff',
              fontSize: '14px',
              fontWeight: 600,
              cursor: !goal.trim() || isSubmitting ? 'not-allowed' : 'pointer',
              opacity: !goal.trim() || isSubmitting ? 0.5 : 1,
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            {isSubmitting ? 'Executing...' : 'Execute'}
            {!isSubmitting && <ArrowRight size={18} />}
          </button>
          <Link
            href="/dashboard"
            style={{
              padding: '14px 24px',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '8px',
              color: 'rgba(255,255,255,0.65)',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
