'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div style={{ background: '#000' }}>
      {/* ──── Hero Section ──── */}
      <section
        style={{
          minHeight: '100svh',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          background: '#000',
          overflow: 'hidden',
        }}
      >
        {/* Dark overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.3)',
            zIndex: 1,
          }}
        />

        {/* Top Navigation */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '32px 40px 0',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.12em',
              color: 'rgba(255,255,255,0.3)',
              textTransform: 'uppercase',
            }}
          >
            OneShot
          </span>

          <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            <Link
              href="/#how-it-works"
              style={{
                fontSize: 13,
                color: 'rgba(255,255,255,0.35)',
                textDecoration: 'none',
                letterSpacing: '0.02em',
              }}
            >
              How it works
            </Link>
            <Link
              href="/dashboard"
              style={{
                fontSize: 13,
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: 99,
                padding: '8px 22px',
                textDecoration: 'none',
                letterSpacing: '0.02em',
              }}
            >
              Start →
            </Link>
          </div>
        </div>

        {/* Hero Content */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
            padding: '0 40px',
          }}
        >
          <div style={{ textAlign: 'center', maxWidth: 'min(900px, 90vw)' }}>
            <h1
              style={{
                fontSize: 'clamp(48px, 11vw, 120px)',
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: '-0.03em',
                margin: '0 0 16px',
                color: '#fff',
              }}
            >
              Describe<br />
              what you need.
            </h1>

            <p
              style={{
                fontSize: 'clamp(40px, 9vw, 100px)',
                fontWeight: 400,
                fontStyle: 'italic',
                lineHeight: 1,
                letterSpacing: '-0.02em',
                margin: '0 0 32px',
                color: '#fff',
              }}
            >
              Get results instantly.
            </p>

            <p
              style={{
                fontSize: 'clamp(14px, 2vw, 16px)',
                color: 'rgba(255,255,255,0.5)',
                margin: 0,
                lineHeight: 1.7,
                letterSpacing: '0.02em',
                maxWidth: 500,
                marginLeft: 'auto',
                marginRight: 'auto',
              }}
            >
              No tweaking. No retries. No friction. Just describe your goal and OneShot handles everything.
            </p>
          </div>
        </div>

        {/* Footer Text */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            justifyContent: 'flex-end',
            padding: '0 40px 28px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', gap: 24 }}>
            <a
              href="#"
              style={{
                fontSize: 11,
                color: 'rgba(255,255,255,0.18)',
                textDecoration: 'none',
                letterSpacing: '0.06em',
              }}
            >
              Privacy
            </a>
          </div>
        </div>
      </section>

      {/* ──── Main Content ──── */}
      <main style={{ background: '#000' }}>
        {/* Try it now */}
        <section
          style={{
            maxWidth: 1080,
            margin: '0 auto',
            padding: '96px 40px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <p
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.12em',
              color: 'rgba(255,255,255,0.2)',
              textTransform: 'uppercase',
              margin: '0 0 28px',
            }}
          >
            Try it now
          </p>
          <div
            style={{
              display: 'flex',
              gap: 12,
              maxWidth: 600,
            }}
          >
            <input
              type="text"
              placeholder="What do you need?"
              style={{
                flex: 1,
                padding: '14px 20px',
                background: 'rgba(0,0,0,0.5)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '14px',
              }}
            />
            <Link
              href="/dashboard/new-task"
              style={{
                padding: '14px 28px',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '14px',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              Start
              <ArrowRight size={16} />
            </Link>
          </div>
          <p style={{ marginTop: 16, fontSize: 12, color: 'rgba(255,255,255,0.18)', letterSpacing: '0.04em' }}>
            Free · No account · Results in seconds
          </p>
        </section>

        {/* Features */}
        <section
          style={{
            maxWidth: 1080,
            margin: '0 auto',
            padding: '96px 40px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(32px, 4.5vw, 60px)',
              fontWeight: 400,
              letterSpacing: '-0.025em',
              margin: '0 0 80px',
              lineHeight: 0.95,
              color: '#fff',
              fontStyle: 'italic',
            }}
          >
            One prompt.<br />
            Professional results.
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 24,
            }}
          >
            {[
              { n: '01', title: '8 Templates', desc: 'Business plans, landing pages, email sequences, and more. Pre-built workflows for common tasks.' },
              { n: '02', title: 'Smart AI', desc: 'Advanced prompting behind the scenes. You just describe what you need, we handle the complexity.' },
              { n: '03', title: 'Fast Results', desc: 'Get professional output in seconds. No waiting, no retries, no tweaking required.' },
              { n: '04', title: 'Save & Share', desc: 'Store your work, download as files, or share with others. Your results, your way.' },
            ].map(({ n, title, desc }) => (
              <div
                key={n}
                style={{
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '14px',
                  padding: '32px',
                  backgroundColor: 'rgba(0,0,0,0.35)',
                  backdropFilter: 'blur(8px)',
                  display: 'flex',
                  flexDirection: 'column',
                  minHeight: '260px',
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'rgba(255,255,255,0.4)',
                    fontFamily: 'monospace',
                    letterSpacing: '0.1em',
                    marginBottom: '16px',
                  }}
                >
                  {n}
                </span>
                <p style={{ fontSize: 16, fontWeight: 700, color: '#ffffff', margin: '0 0 16px', letterSpacing: '-0.01em', lineHeight: 1.3 }}>
                  {title}
                </p>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', margin: 0, lineHeight: 1.7, letterSpacing: '0.01em', flex: 1 }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          style={{
            maxWidth: 1080,
            margin: '0 auto',
            padding: '96px 40px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <p
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.12em',
                color: 'rgba(255,255,255,0.2)',
                textTransform: 'uppercase',
                margin: '0 0 20px',
              }}
            >
              How it works
            </p>
            <h2
              style={{
                fontSize: 'clamp(28px, 3.5vw, 48px)',
                fontWeight: 400,
                letterSpacing: '-0.025em',
                margin: 0,
                lineHeight: 1.05,
                color: '#fff',
                fontStyle: 'italic',
              }}
            >
              Describe what you need.<br />
              Get professional results.
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: '800px', margin: '0 auto' }}>
            {[
              { n: '01', title: 'Type your idea', desc: 'Describe what you need in plain English. No special prompts, no technical jargon.' },
              { n: '02', title: 'AI executes', desc: 'Our system optimizes prompts, manages complexity, and generates your results.' },
              { n: '03', title: 'Download & use', desc: 'Get professional output ready to use. Modify it, share it, or build on it.' },
            ].map(({ n, title, desc }) => (
              <div
                key={n}
                style={{
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '14px',
                  padding: '24px',
                  backgroundColor: 'rgba(0,0,0,0.35)',
                  backdropFilter: 'blur(8px)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  aspectRatio: '1',
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'rgba(255,255,255,0.4)',
                    fontFamily: 'monospace',
                    letterSpacing: '0.1em',
                    marginBottom: '12px',
                  }}
                >
                  {n}
                </span>
                <p style={{ fontSize: 15, fontWeight: 700, margin: '0 0 12px', color: '#fff', letterSpacing: '-0.01em', lineHeight: 1.3 }}>
                  {title}
                </p>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', margin: 0, lineHeight: 1.6, letterSpacing: '0.01em', flex: 1 }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section style={{ maxWidth: 1080, margin: '0 auto', padding: '120px 40px 100px' }}>
          <h2
            style={{
              fontSize: 'clamp(40px, 6vw, 80px)',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              margin: '0 0 20px',
              lineHeight: 0.95,
              color: '#fff',
            }}
          >
            Start building<br />
            <em style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.4)' }}>right now.</em>
          </h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.2)', margin: '0 0 44px', letterSpacing: '0.04em' }}>
            No account. No credit card. No friction.
          </p>
          <Link
            href="/dashboard/new-task"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '12px 28px',
              borderRadius: 99,
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              fontSize: 13,
              fontWeight: 500,
              textDecoration: 'none',
              letterSpacing: '0.04em',
            }}
          >
            Start now →
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer
        style={{
          background: '#000',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          padding: '28px 40px',
        }}
      >
        <div
          style={{
            maxWidth: 1080,
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.1em',
              color: 'rgba(255,255,255,0.2)',
              textTransform: 'uppercase',
            }}
          >
            OneShot
          </span>
          <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
            {[
              { label: 'Dashboard', href: '/dashboard' },
              { label: 'Templates', href: '/dashboard/templates' },
              { label: 'GitHub', href: 'https://github.com/nadellasripad11/oneshot' },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                style={{
                  fontSize: 12,
                  color: 'rgba(255,255,255,0.2)',
                  textDecoration: 'none',
                  letterSpacing: '0.04em',
                }}
              >
                {label}
              </a>
            ))}
          </div>
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.1)', margin: 0, letterSpacing: '0.04em' }}>
            © 2025 Sripad Nadella
          </p>
        </div>
      </footer>
    </div>
  );
}
