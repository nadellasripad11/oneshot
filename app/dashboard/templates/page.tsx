'use client';

import { useRouter } from 'next/navigation';
import {
  FileText,
  Globe,
  Mail,
  BarChart3,
  BookOpen,
  Lightbulb,
  Briefcase,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

const templates = [
  {
    id: '1',
    name: 'Business Plan',
    description: 'Executive summary, market analysis, financials, and 3-year projections ready to present.',
    icon: Briefcase,
    category: 'Business',
    prompt: 'Create a detailed business plan including executive summary, market analysis, competitive landscape, revenue model, and financial projections for the next 3 years.',
  },
  {
    id: '2',
    name: 'Landing Page',
    description: 'Complete page copy with headline, benefits, social proof, and CTA. Includes design notes.',
    icon: Globe,
    category: 'Design',
    prompt: 'Design a high-converting landing page with compelling headline, value proposition, benefits, features, social proof, call-to-action, and design recommendations.',
  },
  {
    id: '3',
    name: 'Sales Email Sequence',
    description: '5 ready-to-send emails with subject lines. Hook, value prop, proof, and close.',
    icon: Mail,
    category: 'Sales',
    prompt: 'Create a 5-email sales sequence with subject lines, body copy, and call-to-action for a B2B SaaS product. Include hook, value prop, social proof, objection handling, and close.',
  },
  {
    id: '4',
    name: 'Research Report',
    description: 'Market trends, top competitors, sizing, growth, and actionable recommendations.',
    icon: BarChart3,
    category: 'Research',
    prompt: 'Write a comprehensive research report analyzing market trends, top competitors, market size, growth potential, and key insights with actionable recommendations.',
  },
  {
    id: '5',
    name: 'Study Guide',
    description: 'Key concepts, summaries, diagrams, and practice questions with answers.',
    icon: BookOpen,
    category: 'Education',
    prompt: 'Create a study guide with key concepts, detailed explanations, diagrams/charts, practice questions, and answers for comprehensive understanding.',
  },
  {
    id: '6',
    name: 'Marketing Strategy',
    description: '6-month plan with target audience, channels, campaigns, calendar, and KPIs.',
    icon: Lightbulb,
    category: 'Marketing',
    prompt: 'Develop a 6-month marketing strategy including target audience, positioning, marketing channels, campaign ideas, content calendar, metrics, and budget allocation.',
  },
  {
    id: '7',
    name: 'Product Requirements',
    description: 'PRD with vision, personas, user stories, acceptance criteria, and features.',
    icon: FileText,
    category: 'Product',
    prompt: 'Write a Product Requirements Document (PRD) including product vision, user personas, user stories with acceptance criteria, features, technical requirements, and success metrics.',
  },
  {
    id: '8',
    name: 'Investor Pitch',
    description: 'Problem, solution, market, business model, traction, and financial projections.',
    icon: Sparkles,
    category: 'Business',
    prompt: 'Create a compelling investor pitch including problem statement, solution, market opportunity, business model, traction, team, financial projections, and ask.',
  },
];

export default function TemplatesPage() {
  const router = useRouter();

  const useTemplate = (template: typeof templates[0]) => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('templatePrompt', template.prompt);
      sessionStorage.setItem('templateCategory', template.category);
    }
    router.push('/dashboard/new-task');
  };

  return (
    <div style={{ padding: '24px 32px', maxWidth: '1400px', margin: '0 auto', background: '#000' }}>
      {/* Header */}
      <div style={{ marginBottom: '48px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>Templates</h1>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.65)' }}>
          Pre-built workflows optimized for specific use cases. Pick one and customize it.
        </p>
      </div>

      {/* Templates Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px',
        }}
      >
        {templates.map((template) => {
          const Icon = template.icon;
          return (
            <button
              key={template.id}
              onClick={() => useTemplate(template)}
              style={{
                background: '#ffffff',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                padding: '24px',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                flexDirection: 'column',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.3)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                <Icon style={{ width: '32px', height: '32px', color: '#000' }} />
                <span
                  style={{
                    padding: '4px 12px',
                    fontSize: '11px',
                    fontWeight: 600,
                    background: 'rgba(0,0,0,0.1)',
                    color: 'rgba(0,0,0,0.65)',
                    borderRadius: '4px',
                  }}
                >
                  {template.category}
                </span>
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#000', marginBottom: '8px' }}>
                {template.name}
              </h3>
              <p style={{ fontSize: '13px', color: 'rgba(0,0,0,0.65)', marginBottom: '16px', flex: 1, lineHeight: 1.6 }}>
                {template.description}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#000', fontWeight: 600, fontSize: '13px' }}>
                Use Template <ArrowRight style={{ width: '16px', height: '16px' }} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
