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

const clarificationTemplates: Record<string, string[]> = {
  research: [
    'What specific industry or market are you researching?',
    'Who is the primary audience for this research?',
    'What decisions or actions will this research inform?',
  ],
  writing: [
    'What is the primary purpose of this content?',
    'Who is the intended audience?',
    'What tone and style do you prefer?',
  ],
  coding: [
    'What programming language or framework?',
    'What specific problem are you trying to solve?',
    'Any constraints or requirements?',
  ],
  design: [
    'Who is the target user or audience?',
    'What problem does this design solve?',
    'Any brand guidelines or style preferences?',
  ],
  business: [
    'What is your target market or customer?',
    'What are your main goals for this?',
    'What is your timeline or constraints?',
  ],
  marketing: [
    'Who is your target audience?',
    'What are your main marketing goals?',
    'What is your budget or resource constraints?',
  ],
  education: [
    'What is the skill level of the learners?',
    'What is the primary learning objective?',
    'How long should this take to complete?',
  ],
  general: [
    'What is the main goal or outcome you want?',
    'Who will use or benefit from this?',
    'What constraints or requirements do you have?',
  ],
};

const exampleGoals = [
  'Create a landing page copy for an AI scheduling assistant targeting small businesses',
  'Write a 5-email cold outreach sequence for a B2B SaaS product launching in Q3',
  'Analyze the top 5 competitors in the meal-prep delivery space and their positioning',
  'Build a financial projection model for a pre-seed fintech startup',
  'Design a product roadmap for a mobile fitness app with 10k early users',
  'Create a social media strategy for a sustainable fashion brand with $50k monthly budget',
];

interface ClarifyingQuestion {
  id: string;
  question: string;
  answer: string;
}

export default function NewTaskPage() {
  const router = useRouter();
  const [goal, setGoal] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showClarification, setShowClarification] = useState(false);
  const [clarifyingQuestions, setClarifyingQuestions] = useState<ClarifyingQuestion[]>([]);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);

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

  const generateClarifyingQuestions = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal.trim()) return;

    setIsLoadingQuestions(true);

    // Use template questions based on category
    const category = selectedType || 'general';
    const templateQuestions = clarificationTemplates[category] || clarificationTemplates.general;

    setClarifyingQuestions(
      templateQuestions.map((q: string, idx: number) => ({
        id: `q${idx}`,
        question: q,
        answer: '',
      }))
    );
    setShowClarification(true);
    setIsLoadingQuestions(false);
  };

  const submitTask = async () => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/execute-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal: goal.trim(),
          category: selectedType,
          clarifications: clarifyingQuestions.map(q => ({ question: q.question, answer: q.answer })),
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

      if (typeof window !== 'undefined') {
        sessionStorage.setItem('taskResult', JSON.stringify(data));
      }

      router.push('/dashboard/executing/1');
    } catch (err) {
      console.error('Task submission error:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
      setIsSubmitting(false);
    }
  };

  const handleClarificationAnswerChange = (id: string, answer: string) => {
    setClarifyingQuestions(prev =>
      prev.map(q => q.id === id ? { ...q, answer } : q)
    );
  };

  const handleExampleClick = (example: string) => {
    setGoal(example);
  };

  return (
    <div style={{ minHeight: '100vh', padding: '48px', maxWidth: '900px', margin: '0 auto', background: '#000' }}>
      {/* Header */}
      <div style={{ marginBottom: '48px' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
          What do you need done?
        </h1>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>
          Be specific about what you're building, who it's for, and what success looks like. The more context, the better the result.
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div style={{ marginBottom: '32px', padding: '16px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.5)', borderRadius: '8px', color: '#ef4444', fontSize: '14px' }}>
          {error}
        </div>
      )}

      {/* Clarification Modal */}
      {showClarification && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50,
        }}>
          <div style={{
            background: '#000',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '12px',
            padding: '40px',
            maxWidth: '600px',
            maxHeight: '80vh',
            overflowY: 'auto',
          }}>
            <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#ffffff', marginBottom: '24px' }}>
              Quick Questions
            </h2>
            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', marginBottom: '32px' }}>
              Help us understand your goal better with a few quick answers.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '32px' }}>
              {clarifyingQuestions.map((q) => (
                <div key={q.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#ffffff' }}>
                    {q.question}
                  </label>
                  <textarea
                    value={q.answer}
                    onChange={(e) => handleClarificationAnswerChange(q.id, e.target.value)}
                    placeholder="Your answer..."
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: 'rgba(255,255,255,0.95)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '6px',
                      fontSize: '14px',
                      color: '#000',
                      fontFamily: 'inherit',
                      resize: 'vertical',
                      minHeight: '80px',
                    }}
                  />
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={submitTask}
                disabled={isSubmitting}
                style={{
                  flex: 1,
                  padding: '12px 20px',
                  background: 'rgba(255,255,255,0.2)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  color: '#ffffff',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  opacity: isSubmitting ? 0.5 : 1,
                }}
              >
                {isSubmitting ? 'Executing...' : 'Execute with Clarifications'}
              </button>
              <button
                onClick={() => {
                  setShowClarification(false);
                  setClarifyingQuestions([]);
                }}
                style={{
                  padding: '12px 20px',
                  background: 'rgba(0,0,0,0.35)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '8px',
                  color: 'rgba(255,255,255,0.65)',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Back
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Input Form */}
      <form onSubmit={generateClarifyingQuestions} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {/* Goal Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <textarea
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Example: Create a landing page for a B2B SaaS tool that helps agencies manage client projects. Target audience: project managers at mid-size agencies. Key benefits to highlight: time savings, team collaboration, real-time reporting."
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
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', fontWeight: 500 }}>Start with an example, then customize:</p>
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
            disabled={!goal.trim() || isLoadingQuestions || isSubmitting}
            style={{
              flex: 1,
              padding: '14px 24px',
              background: !goal.trim() || isLoadingQuestions || isSubmitting ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '8px',
              color: '#ffffff',
              fontSize: '14px',
              fontWeight: 600,
              cursor: !goal.trim() || isLoadingQuestions || isSubmitting ? 'not-allowed' : 'pointer',
              opacity: !goal.trim() || isLoadingQuestions || isSubmitting ? 0.5 : 1,
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            {isLoadingQuestions ? 'Generating questions...' : 'Execute'}
            {!isLoadingQuestions && !isSubmitting && <ArrowRight size={18} />}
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
