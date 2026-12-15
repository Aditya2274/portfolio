import React, { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ExternalLink, GitFork, Layers, Terminal, ShieldCheck, Cpu, CheckCircle2,
  Radar, Smartphone, ChevronDown,
} from 'lucide-react'
import { RoboFlying } from './CyberDroids'

gsap.registerPlugin(ScrollTrigger)

const GH = 'https://github.com/Aditya2274'

const PROJECTS = [
  {
    id: '001',
    title: 'TERF Sentinel',
    subtitle: 'Trust-Enhanced Random Forest IDS for Wireless Sensor Networks',
    category: 'ML Security · Capstone',
    filters: ['ml'],
    period: 'Nov 2026 – Present',
    description:
      'Capstone intrusion detection system that adds dynamic trust scoring to a Random Forest to catch insider routing and MAC-layer attacks (Blackhole, Grayhole, Flooding, Scheduling) in WSNs, with a live SOC console on top.',
    impact: [
      { value: '99.62%', label: 'Accuracy' },
      { value: '99.48%', label: 'Macro F1' },
      { value: '95.4%',  label: 'Low-rate detect' },
    ],
    highlights: [
      'Augmented 15 WSN-DS-style network features with 4 dynamic trust scores (direct forwarding, energy depletion, control-broadcast quota and a composite) to expose insider attacks.',
      'TERF reached 99.62% accuracy and 99.48% macro F1 on 16,000 held-out records, beating Logistic Regression, Decision Tree and a standard Random Forest; Grayhole recall rose from 98.05% to 99.38% (68% fewer misses).',
      'Validated over 50 paired CV folds (corrected t-test p < 1e-5, McNemar p = 1.95e-4) and against the real WSN-DS benchmark of 374k NS-2 LEACH records.',
      'Built the AT-TERF temporal layer: EWMA trust plus a calibrated trust-deviation z-test that detects 95.4% of 15% low-rate droppers within 10 windows at 0.65% honest-node FPR, where the best single-window rule catches 1.3%.',
      'Shipped a live SOC console with cluster monitoring, a clickable confusion matrix and an inference sandbox, with SHA-256 provenance checks that refuse stale predictions.',
    ],
    tech: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'SciPy', 'Jupyter', 'CUSUM', 'JavaScript'],
    accent: 'var(--neon-yellow)',
    icon: Radar,
    github: `${GH}/Anomaly-Detection-and-Security-Enhancement-in-Wireless-Sensor-Networks-WSNs-`,
    repo: 'TERF-WSN-IDS',
    live: null,
    status: 'ACTIVE',
  },
  {
    id: '002',
    title: 'AI-Powered Git Repository Analyzer',
    subtitle: 'Containerized DevOps Platform with IaC & LLM Reports',
    category: 'DevOps · IaC · LLM',
    filters: ['devops', 'fullstack'],
    period: 'Dec 2025 – Present',
    description:
      'Dockerized Git analytics engine grown into a full platform: an Express + TypeScript API and React dashboard on top, Jenkins and GitHub Actions in the middle, and AWS infrastructure provisioned by Terraform, Ansible and Puppet underneath.',
    impact: [
      { value: '3-tier', label: 'TF → Ansible → Puppet' },
      { value: '2',      label: 'CI/CD engines' },
      { value: 'LLM',    label: 'Arch. reports' },
    ],
    highlights: [
      'Analyzer extracts commit velocity, contributor distribution, code churn, hotspot files and stale branches from local or remote repos, with an interactive CLI and zero-commit repo support.',
      'Modular AI pipeline (prompt builder, LangChain Groq provider, report and Chart.js generators) writes Markdown architecture reviews covering bus factor, churn and hygiene, with a static-report fallback.',
      'Platform layer: Express + TypeScript API with Zod validation that triggers Jenkins analysis jobs, and a React + Recharts dashboard tested with Vitest and Testing Library.',
      'Infrastructure as Code: Terraform modules provision AWS EC2; Ansible bootstraps hosts and hands over to Puppet, which manages the Jenkins controller, app releases and Nagios Core + NRPE monitoring with fail-closed credentials.',
      'GitHub Actions builds, validates and publishes versioned images to Docker Hub; a hardened parameterized Jenkins pipeline clones any repo, runs the image and archives the reports.',
    ],
    tech: ['Bash', 'TypeScript', 'Express', 'React', 'Recharts', 'LangChain', 'Groq', 'Docker', 'Jenkins', 'GitHub Actions', 'Terraform', 'AWS EC2', 'Ansible', 'Puppet', 'Nagios'],
    accent: 'var(--neon-green)',
    icon: Terminal,
    github: `${GH}/Git-repo-analyzer`,
    repo: 'Git-repo-analyzer',
    live: null,
    status: 'ACTIVE',
  },
  {
    id: '003',
    title: 'AlgoVault',
    subtitle: 'Sandboxed Code Execution Platform',
    category: 'Systems · Full-Stack',
    filters: ['fullstack', 'devops'],
    period: 'Oct 2025 – Present',
    description:
      'Strongly-typed developer prep platform with its own sandboxed execution engine for JavaScript, TypeScript and Python 3, Zod-validated APIs and a three-service Docker Compose stack.',
    impact: [
      { value: '3',      label: 'Languages' },
      { value: '3.5s',   label: 'Timeout cap' },
      { value: '128MB',  label: 'Memory cap' },
    ],
    highlights: [
      'Sandboxed execution engine for JS, TS and Python 3 with in-memory TypeScript transpilation via the Compiler API, a 3.5s timeout and 128 MB memory cap, and per-test-case verdicts with stdout/stderr capture.',
      'Dynamic starter-code generator derives JS, TS and Python function templates from question titles and test-case input shapes, with zero manual maintenance per problem.',
      'Zod 3-validated request pipelines on every endpoint through reusable validateRequest middleware for body, query and params.',
      'Monaco Editor with per-language save/restore, a custom input runner and a zero-dependency hash router that preserves filter and search state.',
      'Three-service stack (PostgreSQL 16, Express API, Nginx-served React) built with multi-stage Dockerfiles, health-check-gated startup and a non-root runtime user.',
    ],
    tech: ['TypeScript', 'Node.js', 'Express 5', 'PostgreSQL', 'Prisma 7', 'Zod 3', 'React 19', 'Tailwind v4', 'Monaco', 'Docker', 'Nginx'],
    accent: 'var(--neon-magenta)',
    icon: Cpu,
    github: `${GH}/AlgoVault-API`,
    repo: 'AlgoVault-API',
    live: null,
    status: 'ACTIVE',
  },
  {
    id: '004',
    title: 'ThoughtCare',
    subtitle: 'Mental Health Surveillance Platform',
    category: 'Full-Stack · Caching',
    filters: ['fullstack'],
    period: 'Oct 2025 – Nov 2025',
    description:
      'Full-stack mental health platform with 4 user roles, email and Google OAuth sign-in, Redis-backed sessions and automated 2-tier risk scoring, deployed as a decoupled Vercel + Render app.',
    impact: [
      { value: '4',  label: 'User roles' },
      { value: '6',  label: 'Linked models' },
      { value: '2',  label: 'Risk tiers' },
    ],
    highlights: [
      'Supports 4 user roles and 2 sign-in methods (email/password and Google OAuth 2.0) using React, Node.js, Express, MongoDB and Redis.',
      'Redis-backed sessions and role-based authorization (RBAC) protect sensitive counselling workflows.',
      'MongoDB relationships across 6 core models with reference population keep child, assessment, alert, chat and case-note data consistent.',
      'Automated risk scoring raises alerts in 2 severity tiers for counsellor review, assignment and resolution tracking.',
      'Backend on Render with environment-based config; frontend on Vercel.',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'OAuth 2.0', 'RBAC', 'Render', 'Vercel'],
    accent: 'var(--neon-cyan)',
    icon: ShieldCheck,
    github: `${GH}/mental-health-assistance`,
    repo: 'mental-health-assistance',
    live: 'https://thoughtcare.vercel.app',
    status: 'DEPLOYED',
  },
  {
    id: '005',
    title: 'BharatJobs',
    subtitle: 'Hyperlocal Job Discovery Mobile App',
    category: 'Mobile · React Native',
    filters: ['mobile'],
    period: 'Nov 2026',
    description:
      'React Native app that helps blue- and grey-collar workers across India find verified jobs within a few kilometres of home, sorted by locality and distance.',
    impact: [
      { value: 'SDK 58', label: 'Expo' },
      { value: '20/20',  label: 'expo-doctor' },
      { value: 'Strict', label: 'TypeScript' },
    ],
    highlights: [
      'Built with Expo SDK 58 and strict TypeScript, with typed models and route params throughout.',
      'Bottom-tab (Feed, Saved) plus native-stack navigation via React Navigation 7, with smooth transitions into a full Job Details screen.',
      'TanStack React Query 5 over a mock REST service with simulated latency handles caching, pull-to-refresh, loading and retryable error states, including a switch to test network failure.',
      'Saved-jobs bookmarking through React Context stays in sync across job cards, the details screen and a live tab-bar badge.',
      'Passes tsc --noEmit, ESLint and all 20 expo-doctor checks.',
    ],
    tech: ['React Native', 'Expo', 'TypeScript', 'React Navigation 7', 'TanStack Query 5', 'Context API'],
    accent: 'var(--neon-orange)',
    icon: Smartphone,
    github: `${GH}/BharatJobs`,
    repo: 'BharatJobs',
    live: null,
    status: 'COMPLETED',
  },
  {
    id: '006',
    title: 'QuizMaker Platform',
    subtitle: 'Real-Time Assessment & Auto-Evaluation Engine',
    category: 'Full-Stack · Summer Training',
    filters: ['fullstack'],
    period: 'Jun 2025 – Jul 2025',
    description:
      'Quiz platform built during Summer Training at Lovely Professional University, with role-based access for teachers and students and automated real-time grading.',
    impact: [
      { value: '~80%', label: 'Faster grading' },
      { value: '100+', label: 'Sim. users' },
      { value: '2+',   label: 'User types' },
    ],
    highlights: [
      'Role-based authentication for 2+ user types (teachers and students).',
      'REST APIs handle real-time quiz submissions and auto-evaluation for 100+ simulated users.',
      'Automated scoring cut evaluation time by about 80%.',
      'JWT-based authentication with protected routes.',
    ],
    tech: ['React', 'Node.js', 'Express', 'REST APIs', 'JWT Auth', 'MongoDB'],
    accent: 'var(--neon-violet)',
    icon: Layers,
    github: GH,
    repo: null,
    live: null,
    status: 'COMPLETED',
  },
]

const FILTERS = [
  { id: 'all',       label: 'All' },
  { id: 'devops',    label: 'DevOps & IaC' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'ml',        label: 'ML & Security' },
  { id: 'mobile',    label: 'Mobile' },
]

const STATUS_COLORS = {
  DEPLOYED:  'var(--neon-cyan)',
  ACTIVE:    'var(--neon-green)',
  COMPLETED: 'var(--neon-violet)',
}

const VISIBLE_HIGHLIGHTS = 3

// 3D Interactive Tilt Card with Velocity-Triggered Flip
function TiltProjectCard({ proj, index }) {
  const cardRef = useRef(null)
  const lastMouseRef = useRef({ x: 0, y: 0, time: 0 })
  const flipTimerRef = useRef(null)

  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)')
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const [isFlipping, setIsFlipping] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const Icon = proj.icon
  const lit = isHovered || isFlipping
  const hiddenCount = Math.max(0, proj.highlights.length - VISIBLE_HIGHLIGHTS)
  const shownHighlights = expanded ? proj.highlights : proj.highlights.slice(0, VISIBLE_HIGHLIGHTS)

  useEffect(() => () => {
    if (flipTimerRef.current) clearTimeout(flipTimerRef.current)
  }, [])

  const reducedMotion = typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const triggerFlip = (dx, dy) => {
    if (isFlipping || reducedMotion) return
    setIsFlipping(true)
    if (flipTimerRef.current) clearTimeout(flipTimerRef.current)

    const isHorizontal = Math.abs(dx) >= Math.abs(dy)
    const dir = isHorizontal ? (dx >= 0 ? 360 : -360) : (dy >= 0 ? -360 : 360)
    setTransform(isHorizontal
      ? `perspective(1000px) rotateY(${dir}deg) rotateX(0deg) scale3d(1.06, 1.06, 1.06) translateY(-12px)`
      : `perspective(1000px) rotateX(${dir}deg) rotateY(0deg) scale3d(1.06, 1.06, 1.06) translateY(-12px)`)
    setGlare({ x: 50, y: 50, opacity: 0.85 })
    flipTimerRef.current = setTimeout(() => restoreNormal(false), 950)
  }

  const restoreNormal = (instant = false) => {
    if (flipTimerRef.current) clearTimeout(flipTimerRef.current)
    setIsFlipping(false)
    const rest = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateY(0px)'
    if (cardRef.current) {
      cardRef.current.style.transition = 'none'
      setTransform(rest)
      void cardRef.current.offsetHeight
      cardRef.current.style.transition = instant
        ? 'transform 0.1s ease-out, border-color 0.25s ease, box-shadow 0.25s ease'
        : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.3s ease, box-shadow 0.3s ease'
    } else {
      setTransform(rest)
    }
    setGlare(prev => ({ ...prev, opacity: 0 }))
  }

  const handleMouseMove = (e) => {
    if (!cardRef.current || reducedMotion) return
    const now = performance.now()
    const last = lastMouseRef.current
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    if (isFlipping) restoreNormal(true)

    const dt = now - last.time
    if (dt > 8 && dt < 120 && !isFlipping) {
      const dx = x - last.x
      const dy = y - last.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist / dt > 2.0 && dist > 30) {
        lastMouseRef.current = { x, y, time: now }
        triggerFlip(dx, dy)
        return
      }
    }
    lastMouseRef.current = { x, y, time: now }

    const normX = (x / rect.width) * 2 - 1
    const normY = (y / rect.height) * 2 - 1
    const maxTilt = 7
    setTransform(`perspective(1000px) rotateX(${(-normY * maxTilt).toFixed(2)}deg) rotateY(${(normX * maxTilt).toFixed(2)}deg) scale3d(1.015, 1.015, 1.015) translateY(-4px)`)
    setGlare({ x: (x / rect.width) * 100, y: (y / rect.height) * 100, opacity: 1 })
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
    if (isFlipping) restoreNormal(true)
  }

  const handleMouseLeave = (e) => {
    setIsHovered(false)
    const now = performance.now()
    const last = lastMouseRef.current
    const dt = now - last.time

    if (dt > 0 && dt < 100 && !isFlipping && cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect()
      const dx = (e.clientX - rect.left) - last.x
      const dy = (e.clientY - rect.top) - last.y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist / dt > 1.8 && dist > 25) {
        triggerFlip(dx, dy)
        return
      }
    }
    if (!isFlipping) {
      setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateY(0px)')
      setGlare(prev => ({ ...prev, opacity: 0 }))
    }
  }

  return (
    <article
      className="project-card project-card-enter h-full min-w-0"
      style={{ perspective: '1000px', animationDelay: `${index * 70}ms` }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="cyber-card group flex flex-col justify-between h-full relative"
        style={{
          '--card-accent': proj.accent,
          transform,
          transition: isFlipping
            ? 'transform 0.85s cubic-bezier(0.18, 0.89, 0.32, 1.15), border-color 0.35s ease, box-shadow 0.35s ease'
            : isHovered
            ? 'transform 0.08s ease-out, border-color 0.25s ease, box-shadow 0.25s ease'
            : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.3s ease, box-shadow 0.3s ease',
          transformStyle: 'preserve-3d',
          willChange: 'transform',
          borderColor: isFlipping ? proj.accent : isHovered ? `color-mix(in srgb, ${proj.accent} 50%, transparent)` : 'var(--border-subtle)',
          boxShadow: isFlipping
            ? `0 0 50px color-mix(in srgb, ${proj.accent} 30%, transparent)`
            : isHovered
            ? `0 18px 40px -12px color-mix(in srgb, ${proj.accent} 30%, transparent)`
            : 'none',
        }}
      >
        {/* Holographic glare */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 380px at ${glare.x}% ${glare.y}%, color-mix(in srgb, ${proj.accent} 14%, transparent), transparent 75%)`,
            opacity: glare.opacity,
            zIndex: 15,
          }}
        />

        {/* Accent rail */}
        <div
          className="absolute left-0 top-0 bottom-0 w-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
          style={{ background: `linear-gradient(to bottom, ${proj.accent}, transparent 80%)` }}
        />

        <div
          className="p-6 md:p-7 flex-1 flex flex-col justify-between relative z-10"
          style={{ transform: 'translateZ(20px)', transformStyle: 'preserve-3d' }}
        >
          <div>
            {/* Header row */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-11 h-11 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    border: `1px solid color-mix(in srgb, ${proj.accent} 35%, transparent)`,
                    background: `color-mix(in srgb, ${proj.accent} 9%, transparent)`,
                    boxShadow: lit ? `0 0 15px color-mix(in srgb, ${proj.accent} 30%, transparent)` : 'none',
                  }}
                >
                  <Icon size={20} style={{ color: proj.accent }} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[11px]" style={{ color: 'var(--text-dim)' }}>
                      PROJECT_{proj.id}
                    </span>
                    <span className="font-mono text-[11px]" style={{ color: proj.accent }}>
                      {proj.category}
                    </span>
                  </div>
                  <h3
                    className="font-display text-base md:text-lg font-bold uppercase tracking-wider mt-0.5 leading-snug"
                    style={{ color: 'var(--text-primary)', textShadow: lit ? `0 0 12px color-mix(in srgb, ${proj.accent} 60%, transparent)` : 'none' }}
                  >
                    {proj.title}
                  </h3>
                </div>
              </div>

              <span
                className="status-pill flex-shrink-0"
                style={{ '--pill': STATUS_COLORS[proj.status] }}
              >
                <span className="status-dot" />
                {proj.status}
              </span>
            </div>

            {/* Subtitle & period */}
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 mb-4">
              <p className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                {proj.subtitle}
              </p>
              <span className="font-mono text-[11px]" style={{ color: 'var(--text-dim)' }}>
                {proj.period}
              </span>
            </div>

            {/* Impact stats */}
            <div className="grid grid-cols-3 mb-5" style={{ border: '1px solid var(--border-subtle)' }}>
              {proj.impact.map((s, i) => (
                <div
                  key={s.label}
                  className="px-3 py-2.5"
                  style={{ borderLeft: i ? '1px solid var(--border-subtle)' : 'none', background: 'rgba(5,12,24,0.55)' }}
                >
                  <div className="font-display text-sm md:text-base font-bold" style={{ color: proj.accent }}>
                    {s.value}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider mt-0.5" style={{ color: 'var(--text-dim)' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <p className="font-sans text-sm leading-relaxed mb-5" style={{ color: 'var(--text-primary)', opacity: 0.88 }}>
              {proj.description}
            </p>

            {/* Highlights */}
            <div className="mb-5">
              <p className="font-mono text-[11px] uppercase tracking-wider mb-2.5 flex items-center gap-1.5" style={{ color: proj.accent }}>
                <CheckCircle2 size={13} />
                <span>Key engineering</span>
              </p>
              <ul className="space-y-2">
                {shownHighlights.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[13px] font-sans leading-relaxed">
                    <span style={{ color: proj.accent }} className="flex-shrink-0 font-mono text-sm leading-none mt-1">▹</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{bullet}</span>
                  </li>
                ))}
              </ul>
              {hiddenCount > 0 && (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setExpanded(v => !v) }}
                  aria-expanded={expanded}
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <ChevronDown size={13} style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform .25s', color: proj.accent }} />
                  {expanded ? 'Show less' : `+${hiddenCount} more`}
                </button>
              )}
            </div>
          </div>

          {/* Tags & links */}
          <div style={{ transform: 'translateZ(15px)' }}>
            <div className="flex flex-wrap gap-1.5 mb-5">
              {proj.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] px-2 py-0.5"
                  style={{
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-secondary)',
                    background: 'rgba(5,12,24,0.5)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 pt-4" style={{ borderTop: '1px solid var(--border-subtle)' }}>
              <span className="font-mono text-[11px] truncate" style={{ color: 'var(--text-dim)' }}>
                {proj.repo ? `~/${proj.repo}` : '~/github'}
              </span>
              <div className="flex items-center gap-2 flex-shrink-0">
                {proj.github && (
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <GitFork size={12} style={{ color: proj.accent }} /> Source
                  </a>
                )}
                {proj.live && (
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-link card-link-primary"
                    style={{ '--link': proj.accent }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink size={12} /> Live
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)
  const headRef    = useRef(null)
  const [filter, setFilter] = useState('all')

  const visible = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.filters.includes(filter))),
    [filter]
  )
  const counts = useMemo(() => Object.fromEntries(
    FILTERS.map(f => [f.id, f.id === 'all' ? PROJECTS.length : PROJECTS.filter(p => p.filters.includes(f.id)).length])
  ), [])
  const activeCount = PROJECTS.filter(p => p.status === 'ACTIVE').length

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headRef.current) {
        gsap.fromTo(
          headRef.current,
          { opacity: 0, x: -30 },
          {
            opacity: 1, x: 0, duration: 0.6, ease: 'power3.out',
            scrollTrigger: { trigger: headRef.current, start: 'top 90%', once: true },
            clearProps: 'opacity,transform',
          }
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div ref={headRef} className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="section-tag mb-2">// 03 — PROJECTS</p>
            <h2 className="section-title">Selected<span style={{ color: 'var(--neon-cyan)' }}>_Work</span></h2>
            <p className="font-mono text-xs mt-2" style={{ color: 'var(--text-dim)' }}>
              {PROJECTS.length} projects · {activeCount} in active development · move fast across a card to flip it
            </p>
            <div className="section-line" />
          </div>
          <div className="self-start md:self-auto">
            <RoboFlying />
          </div>
        </div>

        {/* Filter bar */}
        <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map(f => {
            const on = filter === f.id
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(f.id)}
                className={`filter-chip ${on ? 'is-on' : ''}`}
              >
                {f.label}
                <span className="filter-count">{counts[f.id]}</span>
              </button>
            )
          })}
        </div>

        {/* Grid */}
        <div key={filter} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {visible.map((proj, i) => (
            <TiltProjectCard key={proj.id} proj={proj} index={i} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href={GH} target="_blank" rel="noopener noreferrer" className="btn-cyber-outline inline-flex">
            <span className="flex items-center gap-2">
              <GitFork size={14} /> View_All_Repos_On_GitHub
            </span>
          </a>
        </div>

      </div>
    </section>
  )
}
