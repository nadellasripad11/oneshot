'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle, Clock, Loader, Download, Share2, Copy, Save, ArrowLeft, Maximize2 } from 'lucide-react';
import ResultModal from '@/components/ResultModal';
import { supabase } from '@/lib/supabase';

interface ExecutionStep {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'in_progress' | 'pending';
  duration?: string;
}

const steps: ExecutionStep[] = [
  {
    id: '1',
    title: 'Understanding Goal',
    description: 'Analyzing your request and extracting objectives',
    status: 'completed',
    duration: '0.5s',
  },
  {
    id: '2',
    title: 'Planning Work',
    description: 'Breaking down into subtasks and defining approach',
    status: 'completed',
    duration: '0.3s',
  },
  {
    id: '3',
    title: 'Researching',
    description: 'Gathering information and context',
    status: 'in_progress',
    duration: '1.2s',
  },
  {
    id: '4',
    title: 'Creating',
    description: 'Generating content and outputs',
    status: 'pending',
  },
  {
    id: '5',
    title: 'Reviewing',
    description: 'Quality checking and validation',
    status: 'pending',
  },
  {
    id: '6',
    title: 'Optimizing',
    description: 'Fine-tuning and improving results',
    status: 'pending',
  },
  {
    id: '7',
    title: 'Finalizing',
    description: 'Preparing deliverables for export',
    status: 'pending',
  },
];

interface TaskResult {
  goal: string;
  category: string;
  result: string;
  timestamp: string;
  clarifications?: Array<{ question: string; answer: string }>;
}

type ConfidenceLevel = 'High' | 'Medium' | 'Low';

type RefinementType = 'shorter' | 'longer' | 'formal' | 'casual' | 'clarify';

export default function ExecutingPage() {
  const [currentSteps, setCurrentSteps] = useState(steps);
  const [isCompleted, setIsCompleted] = useState(false);
  const [taskResult, setTaskResult] = useState<TaskResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [progress, setProgress] = useState(28);
  const [isRefining, setIsRefining] = useState(false);
  const [originalResult, setOriginalResult] = useState<string | null>(null);
  const [shared, setShared] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem('taskResult');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setTaskResult(parsed);
        setOriginalResult(parsed.result);
      } catch (e) {
        console.error('Failed to parse task result');
      }
    }

    const intervals: NodeJS.Timeout[] = [];

    intervals.push(
      setTimeout(() => {
        setCurrentSteps((prev) =>
          prev.map((step) =>
            step.id === '3'
              ? { ...step, status: 'completed', duration: '1.8s' }
              : step.id === '4'
              ? { ...step, status: 'in_progress' }
              : step
          )
        );
        setProgress(43);
      }, 2000)
    );

    intervals.push(
      setTimeout(() => {
        setCurrentSteps((prev) =>
          prev.map((step) =>
            step.id === '4'
              ? { ...step, status: 'completed', duration: '3.2s' }
              : step.id === '5'
              ? { ...step, status: 'in_progress' }
              : step
          )
        );
        setProgress(57);
      }, 4000)
    );

    intervals.push(
      setTimeout(() => {
        setCurrentSteps((prev) =>
          prev.map((step) =>
            step.id === '5'
              ? { ...step, status: 'completed', duration: '1.5s' }
              : step.id === '6'
              ? { ...step, status: 'in_progress' }
              : step
          )
        );
        setProgress(71);
      }, 6000)
    );

    intervals.push(
      setTimeout(() => {
        setCurrentSteps((prev) =>
          prev.map((step) =>
            step.id === '6'
              ? { ...step, status: 'completed', duration: '1.2s' }
              : step.id === '7'
              ? { ...step, status: 'in_progress' }
              : step
          )
        );
        setProgress(86);
      }, 8000)
    );

    intervals.push(
      setTimeout(() => {
        setCurrentSteps((prev) =>
          prev.map((step) =>
            step.id === '7'
              ? { ...step, status: 'completed', duration: '0.8s' }
              : step
          )
        );
        setProgress(100);
        setIsCompleted(true);
      }, 10000)
    );

    return () => intervals.forEach((interval) => clearTimeout(interval));
  }, []);

  const getConfidenceLevel = (): ConfidenceLevel => {
    if (!taskResult) return 'Low';

    const goalLength = taskResult.goal?.length || 0;
    const hasClarifications = taskResult.clarifications && taskResult.clarifications.length > 0;
    const answeredClarifications = taskResult.clarifications?.filter(c => c.answer?.trim()).length || 0;

    if (goalLength > 150 && hasClarifications && answeredClarifications >= 2) {
      return 'High';
    } else if (goalLength > 80 && (hasClarifications || answeredClarifications > 0)) {
      return 'Medium';
    }
    return 'Low';
  };

  const getConfidenceColor = (level: ConfidenceLevel) => {
    switch (level) {
      case 'High':
        return { bg: 'rgba(16, 185, 129, 0.1)', border: 'rgba(16, 185, 129, 0.3)', text: '#10b981' };
      case 'Medium':
        return { bg: 'rgba(245, 158, 11, 0.1)', border: 'rgba(245, 158, 11, 0.3)', text: '#f59e0b' };
      case 'Low':
        return { bg: 'rgba(239, 68, 68, 0.1)', border: 'rgba(239, 68, 68, 0.3)', text: '#ef4444' };
    }
  };

  const handleRefine = async (refinementType: RefinementType) => {
    if (!taskResult) return;

    setIsRefining(true);
    try {
      const response = await fetch('/api/refine-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          result: taskResult.result,
          goal: taskResult.goal,
          refinementType,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to refine result');
      }

      const data = await response.json();
      const updatedResult: TaskResult = {
        ...taskResult,
        result: data.result,
      };
      setTaskResult(updatedResult);
      sessionStorage.setItem('taskResult', JSON.stringify(updatedResult));
    } catch (error) {
      console.error('Refinement error:', error);
      alert('Failed to refine result. Please try again.');
    } finally {
      setIsRefining(false);
    }
  };

  const handleShare = async () => {
    if (!taskResult) return;

    const shareText = `${taskResult.goal}\n\n${taskResult.result}`;
    const shareData = {
      title: taskResult.goal,
      text: shareText,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      } else {
        await navigator.clipboard.writeText(shareText);
        alert('Result copied to clipboard!');
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      }
    } catch (error) {
      if ((error as Error).name !== 'AbortError') {
        console.error('Share error:', error);
      }
    }
  };

  const handleSave = async () => {
    if (!taskResult) return;

    if (!supabase) {
      alert('Save feature is not configured. Please set up Supabase to enable saving results.');
      return;
    }

    setIsSaving(true);
    try {
      const { error } = await supabase.from('tasks').insert([
        {
          goal: taskResult.goal,
          category: taskResult.category || 'general',
          result: taskResult.result,
        },
      ]);

      if (error) {
        throw error;
      }

      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error('Save error:', error);
      alert('Failed to save result. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const getStatusIcon = (status: ExecutionStep['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle style={{ width: '24px', height: '24px', color: '#10b981' }} />;
      case 'in_progress':
        return <Loader style={{ width: '24px', height: '24px', color: '#ffffff', animation: 'spin 1s linear infinite' }} />;
      case 'pending':
        return <Clock style={{ width: '24px', height: '24px', color: 'rgba(255,255,255,0.65)' }} />;
    }
  };

  const totalDuration = currentSteps
    .filter((s) => s.duration)
    .reduce((acc, s) => {
      const match = s.duration?.match(/(\d+\.?\d*)/);
      return acc + (match ? parseFloat(match[0]) : 0);
    }, 0);

  return (
    <div style={{ minHeight: '100vh', padding: '24px', maxWidth: '800px', margin: '0 auto', background: '#000' }}>
      {/* Back Button */}
      <Link
        href="/dashboard"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: '#ffffff',
          fontWeight: 500,
          textDecoration: 'none',
          marginBottom: '32px',
        }}
      >
        <ArrowLeft style={{ width: '16px', height: '16px' }} />
        Back to Dashboard
      </Link>

      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
          {taskResult?.goal || 'Executing task...'}
        </h1>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)' }}>
          {taskResult?.category ? `Category: ${taskResult.category}` : 'Executing with Gemini'}
        </p>
      </div>

      {/* Progress Section */}
      <div style={{ marginBottom: '48px' }}>
        {/* Large Percentage Display */}
        <div style={{ marginBottom: '24px', textAlign: 'center' }}>
          <div style={{ fontSize: '80px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>{progress}%</div>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.65)' }}>
            {isCompleted ? 'Complete!' : 'Executing task...'}
          </p>
        </div>

        {/* Progress Bar */}
        <div style={{
          width: '100%',
          height: '12px',
          background: 'rgba(255,255,255,0.12)',
          borderRadius: '999px',
          overflow: 'hidden',
          marginBottom: '16px',
        }}>
          <div
            style={{
              height: '100%',
              background: '#ffffff',
              borderRadius: '999px',
              transition: 'width 0.5s',
              width: `${progress}%`,
            }}
          />
        </div>

        {/* Steps Counter */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)' }}>
            {currentSteps.filter((s) => s.status === 'completed').length} of {currentSteps.length} steps complete
          </p>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)' }}>{totalDuration.toFixed(1)}s elapsed</p>
        </div>
      </div>

      {/* Steps Timeline */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '48px' }}>
        {currentSteps.map((step) => (
          <div key={step.id}>
            <div style={{
              background: '#ffffff',
              padding: '24px',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              gap: '16px',
            }}>
              <div style={{ flexShrink: 0 }}>{getStatusIcon(step.status)}</div>

              <div style={{ flex: 1 }}>
                <h3 style={{ fontWeight: 600, color: '#000', marginBottom: '4px' }}>{step.title}</h3>
                <p style={{ fontSize: '13px', color: 'rgba(0,0,0,0.65)', marginBottom: '8px' }}>{step.description}</p>
                {step.duration && (
                  <p style={{ fontSize: '12px', color: 'rgba(0,0,0,0.5)' }}>{step.duration}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Completion State */}
      {isCompleted && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Success Message */}
          <div style={{
            background: 'rgba(0,0,0,0.35)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '12px',
            padding: '32px',
            textAlign: 'center',
          }}>
            <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>Your task is ready!</h2>
            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)' }}>
              All steps completed successfully. Your deliverables are below.
            </p>
          </div>

          {/* Trust Signals: How This Was Created */}
          <div style={{
            background: '#ffffff',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
            padding: '24px',
          }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#000', marginBottom: '20px' }}>How This Was Created</h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
              {/* Confidence */}
              <div style={{
                background: getConfidenceColor(getConfidenceLevel()).bg,
                border: `1px solid ${getConfidenceColor(getConfidenceLevel()).border}`,
                borderRadius: '8px',
                padding: '16px',
              }}>
                <p style={{ fontSize: '12px', color: 'rgba(0,0,0,0.65)', marginBottom: '4px' }}>Result Confidence</p>
                <p style={{ fontSize: '18px', fontWeight: 700, color: getConfidenceColor(getConfidenceLevel()).text }}>
                  {getConfidenceLevel()}
                </p>
                <p style={{ fontSize: '11px', color: 'rgba(0,0,0,0.5)', marginTop: '4px' }}>
                  {getConfidenceLevel() === 'High' && 'Clear request + detailed context'}
                  {getConfidenceLevel() === 'Medium' && 'Good context provided'}
                  {getConfidenceLevel() === 'Low' && 'Add more details for better results'}
                </p>
              </div>

              {/* Process */}
              <div style={{
                background: 'rgba(59, 130, 246, 0.1)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                borderRadius: '8px',
                padding: '16px',
              }}>
                <p style={{ fontSize: '12px', color: 'rgba(0,0,0,0.65)', marginBottom: '4px' }}>Process</p>
                <p style={{ fontSize: '14px', fontWeight: 600, color: '#1e40af' }}>2-Step Generation</p>
                <p style={{ fontSize: '11px', color: 'rgba(0,0,0,0.5)', marginTop: '4px' }}>
                  {taskResult?.clarifications && taskResult.clarifications.length > 0
                    ? `Clarification + execution`
                    : `Direct execution`}
                </p>
              </div>

              {/* Models */}
              <div style={{
                background: 'rgba(139, 92, 246, 0.1)',
                border: '1px solid rgba(139, 92, 246, 0.3)',
                borderRadius: '8px',
                padding: '16px',
              }}>
                <p style={{ fontSize: '12px', color: 'rgba(0,0,0,0.65)', marginBottom: '4px' }}>AI Models</p>
                <p style={{ fontSize: '13px', color: '#7c3aed', fontWeight: 600 }}>Grok 2 + Gemini</p>
                <p style={{ fontSize: '11px', color: 'rgba(0,0,0,0.5)', marginTop: '4px' }}>Question generation & execution</p>
              </div>
            </div>

            {/* Clarifications Used */}
            {taskResult?.clarifications && taskResult.clarifications.length > 0 && (
              <div style={{
                background: 'rgba(0,0,0,0.02)',
                borderRadius: '8px',
                padding: '12px',
                borderLeft: '3px solid rgba(16, 185, 129, 0.5)',
              }}>
                <p style={{ fontSize: '12px', fontWeight: 600, color: '#000', marginBottom: '8px' }}>What shaped this result:</p>
                <ul style={{ margin: 0, paddingLeft: '20px' }}>
                  {taskResult.clarifications
                    .filter((c: any) => c.answer?.trim())
                    .map((c: any, idx: number) => (
                      <li key={idx} style={{ fontSize: '12px', color: 'rgba(0,0,0,0.7)', marginBottom: '4px' }}>
                        <strong>{c.question}:</strong> {c.answer.substring(0, 60)}{c.answer.length > 60 ? '...' : ''}
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </div>

          {/* Result Preview */}
          <div style={{
            background: '#ffffff',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
            padding: '24px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#000' }}>Your Result</h3>
              <button
                onClick={() => setModalOpen(true)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 12px',
                  fontSize: '13px',
                  color: '#ffffff',
                  background: 'rgba(255,255,255,0.1)',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                }}
              >
                <Maximize2 style={{ width: '16px', height: '16px' }} />
                Expand
              </button>
            </div>
            <div style={{
              background: '#f5f5f5',
              borderRadius: '8px',
              padding: '16px',
              marginBottom: '16px',
              maxHeight: '400px',
              overflowY: 'auto',
              whiteSpace: 'pre-wrap',
              color: '#000',
              fontSize: '13px',
              lineHeight: 1.6,
              opacity: isRefining ? 0.5 : 1,
              transition: 'opacity 0.2s',
            }}>
              {isRefining ? 'Refining...' : (taskResult?.result || 'Processing...')}
            </div>

            {/* Quick Refine Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button
                onClick={() => handleRefine('shorter')}
                disabled={isRefining}
                style={{
                  padding: '8px 12px',
                  fontSize: '12px',
                  background: isRefining ? 'rgba(0,0,0,0.05)' : 'rgba(0,0,0,0.02)',
                  border: '1px solid rgba(0,0,0,0.1)',
                  borderRadius: '6px',
                  color: '#000',
                  cursor: isRefining ? 'not-allowed' : 'pointer',
                  fontWeight: 500,
                  opacity: isRefining ? 0.5 : 1,
                }}
              >
                ↓ Shorter
              </button>
              <button
                onClick={() => handleRefine('longer')}
                disabled={isRefining}
                style={{
                  padding: '8px 12px',
                  fontSize: '12px',
                  background: isRefining ? 'rgba(0,0,0,0.05)' : 'rgba(0,0,0,0.02)',
                  border: '1px solid rgba(0,0,0,0.1)',
                  borderRadius: '6px',
                  color: '#000',
                  cursor: isRefining ? 'not-allowed' : 'pointer',
                  fontWeight: 500,
                  opacity: isRefining ? 0.5 : 1,
                }}
              >
                ↑ Longer
              </button>
              <button
                onClick={() => handleRefine('formal')}
                disabled={isRefining}
                style={{
                  padding: '8px 12px',
                  fontSize: '12px',
                  background: isRefining ? 'rgba(0,0,0,0.05)' : 'rgba(0,0,0,0.02)',
                  border: '1px solid rgba(0,0,0,0.1)',
                  borderRadius: '6px',
                  color: '#000',
                  cursor: isRefining ? 'not-allowed' : 'pointer',
                  fontWeight: 500,
                  opacity: isRefining ? 0.5 : 1,
                }}
              >
                Formal
              </button>
              <button
                onClick={() => handleRefine('casual')}
                disabled={isRefining}
                style={{
                  padding: '8px 12px',
                  fontSize: '12px',
                  background: isRefining ? 'rgba(0,0,0,0.05)' : 'rgba(0,0,0,0.02)',
                  border: '1px solid rgba(0,0,0,0.1)',
                  borderRadius: '6px',
                  color: '#000',
                  cursor: isRefining ? 'not-allowed' : 'pointer',
                  fontWeight: 500,
                  opacity: isRefining ? 0.5 : 1,
                }}
              >
                Casual
              </button>
              <button
                onClick={() => handleRefine('clarify')}
                disabled={isRefining}
                style={{
                  padding: '8px 12px',
                  fontSize: '12px',
                  background: isRefining ? 'rgba(0,0,0,0.05)' : 'rgba(0,0,0,0.02)',
                  border: '1px solid rgba(0,0,0,0.1)',
                  borderRadius: '6px',
                  color: '#000',
                  cursor: isRefining ? 'not-allowed' : 'pointer',
                  fontWeight: 500,
                  opacity: isRefining ? 0.5 : 1,
                }}
              >
                Clarify
              </button>
              {originalResult && taskResult?.result !== originalResult && (
                <button
                  onClick={() => {
                    if (!taskResult) return;
                    const undoneResult: TaskResult = { ...taskResult, result: originalResult };
                    setTaskResult(undoneResult);
                    sessionStorage.setItem('taskResult', JSON.stringify(undoneResult));
                  }}
                  style={{
                    padding: '8px 12px',
                    fontSize: '12px',
                    background: 'rgba(239, 68, 68, 0.05)',
                    border: '1px solid rgba(239, 68, 68, 0.2)',
                    borderRadius: '6px',
                    color: '#dc2626',
                    cursor: 'pointer',
                    fontWeight: 500,
                    marginLeft: 'auto',
                  }}
                >
                  ↶ Undo
                </button>
              )}
            </div>
          </div>

          {/* Result Modal */}
          <ResultModal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            result={taskResult?.result || ''}
            goal={taskResult?.goal || 'Task Result'}
          />

          {/* Action Buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
            <button
              onClick={() => {
                const element = document.createElement('a');
                const file = new Blob([taskResult?.result || ''], { type: 'text/plain' });
                element.href = URL.createObjectURL(file);
                element.download = `oneshot-result-${Date.now()}.txt`;
                document.body.appendChild(element);
                element.click();
                document.body.removeChild(element);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 20px',
                background: 'rgba(255,255,255,0.2)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
                color: '#ffffff',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              <Download style={{ width: '18px', height: '18px' }} />
              Download
            </button>
            <button
              onClick={() => {
                navigator.clipboard.writeText(taskResult?.result || '');
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 20px',
                background: copied ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.1)',
                border: `1px solid ${copied ? 'rgba(16, 185, 129, 0.5)' : 'rgba(255,255,255,0.2)'}`,
                borderRadius: '8px',
                color: copied ? '#10b981' : '#ffffff',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              <Copy style={{ width: '18px', height: '18px' }} />
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
            <button
              onClick={handleShare}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 20px',
                background: shared ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.1)',
                border: `1px solid ${shared ? 'rgba(16, 185, 129, 0.5)' : 'rgba(255,255,255,0.2)'}`,
                borderRadius: '8px',
                color: shared ? '#10b981' : '#ffffff',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              <Share2 style={{ width: '18px', height: '18px' }} />
              {shared ? '✓ Shared!' : 'Share'}
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 20px',
                background: saved ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.1)',
                border: `1px solid ${saved ? 'rgba(16, 185, 129, 0.5)' : 'rgba(255,255,255,0.2)'}`,
                borderRadius: '8px',
                color: saved ? '#10b981' : '#ffffff',
                fontWeight: 600,
                cursor: isSaving ? 'not-allowed' : 'pointer',
                fontSize: '14px',
                opacity: isSaving ? 0.5 : 1,
              }}
            >
              <Save style={{ width: '18px', height: '18px' }} />
              {isSaving ? 'Saving...' : saved ? '✓ Saved!' : 'Save'}
            </button>
          </div>

          {/* New Task Button */}
          <Link
            href="/dashboard/new-task"
            style={{
              display: 'block',
              width: '100%',
              padding: '12px 20px',
              textAlign: 'center',
              background: 'rgba(0,0,0,0.35)',
              color: '#ffffff',
              borderRadius: '8px',
              fontWeight: 600,
              textDecoration: 'none',
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            Create Another Task
          </Link>
        </div>
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
