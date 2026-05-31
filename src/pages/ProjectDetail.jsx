import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Share2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../data'
import { TabBar, StageBadge, Avatar, FundingBar, BackHeader, UpvoteBtn, SaveBtn, PrimaryBtn, formatNum, pageVariants } from '../ui'

const TABS = ['Overview', 'Updates', 'Discussion', 'Support']

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find(p => p.id === id) || projects[0]

  const [tab, setTab]         = useState('Overview')
  const [upvoted, setUpvoted] = useState(false)
  const [saved, setSaved]     = useState(false)
  const [following, setFollowing] = useState(false)

  return (
    <motion.div
      className="flex flex-col min-h-svh"
      style={{ background: 'var(--bg)' }}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Hero */}
      <div className="relative flex-shrink-0" style={{ height: 310 }}>
        <div className="absolute inset-0" style={project.coverStyle} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 30%, var(--bg) 100%)' }} />

        <BackHeader
          right={
            <motion.button
              whileTap={{ scale: 0.84 }}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(0,0,0,.52)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,.1)' }}
            >
              <Share2 size={16} color="#F5F5F5" />
            </motion.button>
          }
        />

        {/* Project info at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-4">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span
              className="text-[11px] font-medium"
              style={{ background: 'rgba(0,0,0,.55)', backdropFilter: 'blur(8px)', color: 'rgba(255,255,255,.8)', borderRadius: 8, padding: '4px 9px' }}
            >
              {project.category}
            </span>
            <StageBadge stage={project.stage} small />
            {project.isLaunchpadEntry && (
              <span
                className="text-[10px] font-semibold"
                style={{ background: 'rgba(245,194,49,.2)', color: '#F5C231', borderRadius: 8, padding: '4px 9px' }}
              >
                🚀 #{project.launchpadRank} Launchpad
              </span>
            )}
          </div>
          <h1 className="font-bold text-white leading-tight" style={{ fontSize: 26, letterSpacing: '-0.02em' }}>
            {project.title}
          </h1>
          <p style={{ color: 'rgba(255,255,255,.7)', fontSize: 13, marginTop: 4 }}>{project.pitch}</p>
        </div>
      </div>

      {/* Creator row */}
      <div
        className="px-4 py-3 flex items-center gap-3"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <Avatar user={project.creator} size="md" />
        <div className="flex-1">
          <p className="font-semibold text-[14px]" style={{ color: 'var(--text)' }}>{project.creator.name}</p>
          <p className="text-[12px]" style={{ color: 'var(--text-3)' }}>{project.creator.role}</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.88 }}
          onClick={() => setFollowing(f => !f)}
          className="font-semibold text-[13px]"
          style={{
            padding: '8px 18px',
            borderRadius: 999,
            background: following ? 'var(--surface-2)' : 'var(--accent)',
            color: following ? 'var(--text-3)' : '#fff',
            boxShadow: following ? 'none' : '0 4px 16px var(--accent-glow)',
            border: following ? '1px solid var(--border-hi)' : 'none',
            transition: 'all 0.2s',
          }}
        >
          {following ? 'Following' : 'Follow'}
        </motion.button>
      </div>

      {/* Stats row */}
      <div
        className="px-4 py-3 flex items-center gap-3"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <UpvoteBtn count={project.stats.upvotes + (upvoted ? 1 : 0)} active={upvoted} onToggle={() => setUpvoted(u => !u)} size="sm" />
        <SaveBtn   count={project.stats.saves   + (saved  ? 1 : 0)} active={saved}   onToggle={() => setSaved(s => !s)}   size="sm" />

        <div className="flex items-center gap-1" style={{ color: 'var(--text-3)', fontSize: 13 }}>
          <span>✦</span>
          <span>{formatNum(project.stats.comments)}</span>
        </div>

        <div className="flex items-center gap-1 ml-1" style={{ color: 'var(--text-3)', fontSize: 13 }}>
          <span>👁</span>
          <span>{formatNum(project.stats.views)}</span>
        </div>

        <div className="ml-auto flex flex-col items-center" style={{ lineHeight: 1 }}>
          <span
            className="font-bold text-[20px]"
            style={{ color: project.interestScore >= 90 ? 'var(--green)' : 'var(--accent)' }}
          >
            {project.interestScore}
          </span>
          <span className="text-[9px] font-medium" style={{ color: 'var(--text-3)', letterSpacing: '0.08em' }}>SCORE</span>
        </div>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      <div className="flex-1 overflow-y-auto pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {tab === 'Overview'    && <OverviewTab    project={project} />}
            {tab === 'Updates'     && <UpdatesTab     project={project} />}
            {tab === 'Discussion'  && <DiscussionTab  project={project} />}
            {tab === 'Support'     && <SupportTab     project={project} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

// ── Section wrapper ────────────────────────────────────────────────────────

function Section({ title, emoji, children }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[16px]">{emoji}</span>
        <h3 className="font-semibold text-[15px]" style={{ color: 'var(--text)' }}>{title}</h3>
      </div>
      {children}
    </div>
  )
}

// ── Overview Tab ───────────────────────────────────────────────────────────

function OverviewTab({ project }) {
  return (
    <div className="p-4 space-y-5">
      <Section title="The Problem" emoji="⚠️">
        <p style={{ color: 'var(--text-2)', fontSize: 14, lineHeight: 1.65 }}>{project.problem}</p>
      </Section>

      <Section title="The Solution" emoji="💡">
        <p style={{ color: 'var(--text-2)', fontSize: 14, lineHeight: 1.65 }}>{project.solution}</p>
      </Section>

      <Section title="Why Now" emoji="⚡">
        <p style={{ color: 'var(--text-2)', fontSize: 14, lineHeight: 1.65 }}>{project.whyNow}</p>
      </Section>

      {/* Roadmap */}
      <Section title="Roadmap" emoji="🗺️">
        <div className="space-y-3">
          {project.roadmapSteps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              className="flex items-center gap-3"
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-[11px] font-bold"
                style={{
                  background: i < project.currentStep ? 'var(--green)' : i === project.currentStep ? 'var(--accent)' : 'var(--surface-2)',
                  color: i <= project.currentStep ? '#000' : 'var(--text-3)',
                  boxShadow: i === project.currentStep ? '0 0 10px var(--accent-glow)' : 'none',
                }}
              >
                {i < project.currentStep ? '✓' : i + 1}
              </div>
              <span
                className="text-[13px] flex-1"
                style={{ color: i <= project.currentStep ? 'var(--text)' : 'var(--text-3)' }}
              >
                {step}
              </span>
              {i === project.currentStep && (
                <span
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}
                >
                  Current
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Open Roles */}
      {project.openRoles?.length > 0 && (
        <Section title="Open Roles" emoji="🤝">
          <div className="space-y-2">
            {project.openRoles.map(role => (
              <div
                key={role}
                className="flex items-center justify-between p-3 rounded-[14px]"
                style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
              >
                <span className="text-[13px] font-medium" style={{ color: 'var(--text)' }}>{role}</span>
                <motion.button
                  whileTap={{ scale: 0.88 }}
                  className="text-[12px] font-semibold px-4 py-1.5 rounded-full"
                  style={{ background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid rgba(249,115,22,.2)' }}
                >
                  Apply
                </motion.button>
              </div>
            ))}
          </div>
        </Section>
      )}
    </div>
  )
}

// ── Updates Tab ────────────────────────────────────────────────────────────

function UpdatesTab({ project }) {
  if (!project.updates.length) return <EmptyState emoji="📝" text="No updates yet. Follow to be notified." />
  return (
    <div className="p-4 space-y-3">
      {project.updates.map((u, i) => (
        <motion.div
          key={u.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="p-4 rounded-[18px]"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
        >
          <div className="flex items-center justify-between mb-2">
            <span
              className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
              style={u.type === 'milestone'
                ? { background: 'var(--green-dim)', color: 'var(--green)' }
                : { background: 'var(--surface-2)', color: 'var(--text-3)' }
              }
            >
              {u.type === 'milestone' ? '🏁 Milestone' : '📌 Update'}
            </span>
            <span className="text-[11px]" style={{ color: 'var(--text-3)' }}>{u.date}</span>
          </div>
          <h4 className="font-semibold text-[14px]" style={{ color: 'var(--text)' }}>{u.title}</h4>
          <p className="text-[13px] mt-1.5 leading-relaxed" style={{ color: 'var(--text-2)' }}>{u.body}</p>
        </motion.div>
      ))}
    </div>
  )
}

// ── Discussion Tab ─────────────────────────────────────────────────────────

function DiscussionTab({ project }) {
  const [comment, setComment] = useState('')
  return (
    <div className="p-4 space-y-3">
      {/* Prompt chips */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {["Would you use this?", "What's unclear?", "Fair price?", "Key feature?"].map(q => (
          <motion.button
            key={q}
            whileTap={{ scale: 0.9 }}
            className="flex-shrink-0 text-[11px] font-medium px-3 py-2 rounded-full"
            style={{ border: '1px solid var(--border-hi)', color: 'var(--text-3)', background: 'var(--surface)' }}
          >
            {q}
          </motion.button>
        ))}
      </div>

      {project.comments.map((c, i) => (
        <motion.div
          key={c.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07 }}
          className="flex gap-3"
        >
          <div
            className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-[11px] font-semibold"
            style={{ background: c.user.color, color: '#fff' }}
          >
            {c.user.initials}
          </div>
          <div className="flex-1 p-3 rounded-[16px] rounded-tl-sm" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-[12px]" style={{ color: 'var(--text)' }}>{c.user.name}</span>
              <span className="text-[11px]" style={{ color: 'var(--text-3)' }}>{c.date}</span>
            </div>
            <p className="text-[13px] leading-snug" style={{ color: 'var(--text-2)' }}>{c.text}</p>
            {c.helpful && (
              <span className="mt-1.5 inline-block text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ background: 'var(--green-dim)', color: 'var(--green)' }}>
                ✓ Helpful
              </span>
            )}
          </div>
        </motion.div>
      ))}

      {/* Comment input */}
      <div className="flex gap-2 pt-1">
        <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-[11px] font-semibold" style={{ background: 'var(--accent)', color: '#fff' }}>
          AM
        </div>
        <div className="flex-1 flex gap-2">
          <input
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="Add your feedback..."
            className="flex-1 text-[13px] outline-none"
            style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 14, padding: '10px 14px',
              color: 'var(--text)',
            }}
          />
          <motion.button
            whileTap={{ scale: 0.84 }}
            className="w-9 h-9 rounded-[12px] flex items-center justify-center flex-shrink-0"
            style={{ background: 'var(--accent-dim)', marginTop: 1 }}
          >
            <span style={{ color: 'var(--accent)', fontSize: 18, lineHeight: 1 }}>→</span>
          </motion.button>
        </div>
      </div>
    </div>
  )
}

// ── Support Tab ────────────────────────────────────────────────────────────

function SupportTab({ project }) {
  if (!project.isSupportEnabled) {
    return (
      <div className="p-4 space-y-4">
        <div className="p-5 rounded-[20px] text-center" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <motion.span
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 400 }}
            className="text-[36px] block mb-3"
          >
            🔒
          </motion.span>
          <p className="font-semibold text-[15px]" style={{ color: 'var(--text)' }}>Support not yet open</p>
          <p className="text-[13px] mt-1.5 leading-relaxed" style={{ color: 'var(--text-3)' }}>
            This project is still in the validation phase. Support opens once interest thresholds are met.
          </p>
          <PrimaryBtn fullWidth onClick={() => {}} style={{ marginTop: 16 }}>
            Notify Me When Open
          </PrimaryBtn>
        </div>

        <div className="p-4 rounded-[18px]" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <p className="font-semibold text-[14px] mb-3" style={{ color: 'var(--text)' }}>Signal your interest</p>
          <div className="space-y-2">
            {["I'd use this", "I'd pre-order", "I want beta access", "I'd recommend this"].map((signal, i) => (
              <motion.button
                key={signal}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                whileTap={{ scale: 0.96 }}
                className="w-full text-left text-[13px] p-3 rounded-[12px] flex items-center gap-2"
                style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--text-2)' }}
              >
                <span style={{ color: 'var(--accent)' }}>+</span> {signal}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-4">
      <div className="p-4 rounded-[18px]" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
        <p className="text-[12px] font-semibold mb-3" style={{ color: 'var(--green)' }}>🟢 Support is Open</p>
        <FundingBar raised={project.supportRaised} goal={project.supportGoal} color="var(--accent)" />
        <p className="text-[12px] mt-2" style={{ color: 'var(--text-3)' }}>{project.stats.followers} backers</p>
      </div>

      <PrimaryBtn fullWidth onClick={() => {}}>Support This Project</PrimaryBtn>

      <div className="p-4 rounded-[18px]" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
        <p className="font-semibold text-[14px] mb-2" style={{ color: 'var(--text)' }}>How funds will be used</p>
        <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-2)' }}>
          Funds go towards prototype tooling, material testing, and the first small-batch manufacturing run.
        </p>
        <div className="flex items-center gap-2 mt-3 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
          <span className="text-[13px]">🔐</span>
          <p className="text-[12px]" style={{ color: 'var(--text-3)' }}>Creator is verified. Subject to NEO's trust policy.</p>
        </div>
      </div>
    </div>
  )
}

function EmptyState({ emoji, text }) {
  return (
    <div className="py-14 flex flex-col items-center text-center px-6">
      <span className="text-[36px] mb-3">{emoji}</span>
      <p className="text-[14px]" style={{ color: 'var(--text-3)' }}>{text}</p>
    </div>
  )
}
