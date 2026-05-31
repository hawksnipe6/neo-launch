import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Share2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../data'
import { TabBar, StageBadge, Avatar, FundingBar, BackHeader, UpvoteBtn, SaveBtn, PrimaryBtn, Hr, formatNum, pageVariants } from '../ui'

const TABS = ['Overview', 'Updates', 'Discussion', 'Support']

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find(p => p.id === id) || projects[0]
  const [tab, setTab]             = useState('Overview')
  const [upvoted, setUpvoted]     = useState(false)
  const [saved, setSaved]         = useState(false)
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
      <div className="relative flex-shrink-0" style={{ height: 300 }}>
        <div className="absolute inset-0" style={project.coverStyle} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 30%, var(--bg) 100%)' }} />
        <BackHeader
          right={
            <motion.button
              whileTap={{ scale: 0.84 }}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(0,0,0,.5)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,.1)' }}
            >
              <Share2 size={16} color="#F5F5F5" />
            </motion.button>
          }
        />
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-4">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span style={{ fontSize: 11, fontWeight: 500, background: 'rgba(0,0,0,.5)', backdropFilter: 'blur(8px)', color: 'rgba(255,255,255,.8)', borderRadius: 7, padding: '3px 8px' }}>
              {project.category}
            </span>
            <StageBadge stage={project.stage} />
            {project.isLaunchpadEntry && (
              <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--yellow)', background: 'rgba(0,0,0,.4)', borderRadius: 7, padding: '3px 8px' }}>
                🚀 #{project.launchpadRank} Launchpad
              </span>
            )}
          </div>
          <h1 style={{ fontSize: 25, fontWeight: 800, color: '#fff', lineHeight: 1.18, letterSpacing: '-0.02em' }}>
            {project.title}
          </h1>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,.65)', marginTop: 4 }}>{project.pitch}</p>
        </div>
      </div>

      {/* Creator row — flat, hairline below */}
      <div className="flex items-center gap-3 px-4 py-3">
        <Avatar user={project.creator} size="md" />
        <div style={{ flex: 1 }}>
          <p style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>{project.creator.name}</p>
          <p style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 1 }}>{project.creator.role}</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.88 }}
          onClick={() => setFollowing(f => !f)}
          style={{
            padding: '7px 18px', borderRadius: 999, fontSize: 13, fontWeight: 600,
            background: following ? 'transparent' : 'var(--accent)',
            color: following ? 'var(--text-3)' : '#fff',
            border: following ? '1px solid var(--hairline)' : 'none',
            boxShadow: following ? 'none' : '0 3px 14px var(--accent-glow)',
            transition: 'all 0.18s', cursor: 'pointer',
          }}
        >
          {following ? 'Following' : 'Follow'}
        </motion.button>
      </div>
      <Hr className="mx-4" />

      {/* Stats row — flat, hairline below */}
      <div className="flex items-center gap-3 px-4 py-3">
        <UpvoteBtn count={project.stats.upvotes + (upvoted ? 1 : 0)} active={upvoted} onToggle={() => setUpvoted(u => !u)} size="sm" />
        <SaveBtn   count={project.stats.saves   + (saved  ? 1 : 0)} active={saved}   onToggle={() => setSaved(s => !s)}   size="sm" />
        <div className="flex items-center gap-1" style={{ color: 'var(--text-3)', fontSize: 12 }}>
          <span>✦</span><span>{formatNum(project.stats.comments)}</span>
        </div>
        <div className="flex items-center gap-1" style={{ color: 'var(--text-3)', fontSize: 12 }}>
          <span>👁</span><span>{formatNum(project.stats.views)}</span>
        </div>
        <div className="ml-auto flex flex-col items-center" style={{ lineHeight: 1 }}>
          <span style={{ fontWeight: 800, fontSize: 19, color: project.interestScore >= 90 ? 'var(--green)' : 'var(--accent)' }}>
            {project.interestScore}
          </span>
          <span style={{ fontSize: 9, color: 'var(--text-3)', letterSpacing: '0.08em', marginTop: 1 }}>SCORE</span>
        </div>
      </div>
      <Hr />

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      <div className="flex-1 overflow-y-auto pb-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {tab === 'Overview'   && <OverviewTab   project={project} />}
            {tab === 'Updates'    && <UpdatesTab    project={project} />}
            {tab === 'Discussion' && <DiscussionTab project={project} />}
            {tab === 'Support'    && <SupportTab    project={project} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

// ── Section label ──────────────────────────────────────────────────────────

function SectionLabel({ emoji, title }) {
  return (
    <div className="flex items-center gap-2 px-4 pt-5 pb-2">
      <span style={{ fontSize: 14 }}>{emoji}</span>
      <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
        {title}
      </span>
    </div>
  )
}

// ── Overview Tab ───────────────────────────────────────────────────────────

function OverviewTab({ project }) {
  return (
    <div>
      <SectionLabel emoji="⚠️" title="The Problem" />
      <p className="px-4 pb-5" style={{ color: 'var(--text-2)', fontSize: 14, lineHeight: 1.65 }}>
        {project.problem}
      </p>
      <Hr className="mx-4" />

      <SectionLabel emoji="💡" title="The Solution" />
      <p className="px-4 pb-5" style={{ color: 'var(--text-2)', fontSize: 14, lineHeight: 1.65 }}>
        {project.solution}
      </p>
      <Hr className="mx-4" />

      <SectionLabel emoji="⚡" title="Why Now" />
      <p className="px-4 pb-5" style={{ color: 'var(--text-2)', fontSize: 14, lineHeight: 1.65 }}>
        {project.whyNow}
      </p>
      <Hr className="mx-4" />

      {/* Roadmap — flat numbered list with hairlines */}
      <SectionLabel emoji="🗺️" title="Roadmap" />
      {project.roadmapSteps.map((step, i) => (
        <div key={i}>
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-3 px-4 py-3"
          >
            <div
              className="flex items-center justify-center flex-shrink-0"
              style={{
                width: 26, height: 26, borderRadius: '50%', fontSize: 11, fontWeight: 700,
                background: i < project.currentStep ? 'var(--green)' : i === project.currentStep ? 'var(--accent)' : 'transparent',
                color: i <= project.currentStep ? '#000' : 'var(--text-3)',
                border: i > project.currentStep ? '1px solid var(--hairline)' : 'none',
                boxShadow: i === project.currentStep ? '0 0 8px var(--accent-glow)' : 'none',
              }}
            >
              {i < project.currentStep ? '✓' : i + 1}
            </div>
            <span style={{ fontSize: 13, color: i <= project.currentStep ? 'var(--text)' : 'var(--text-3)', flex: 1 }}>{step}</span>
            {i === project.currentStep && (
              <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--accent)' }}>Current</span>
            )}
          </motion.div>
          {i < project.roadmapSteps.length - 1 && <Hr className="mx-4" />}
        </div>
      ))}

      {/* Open Roles — flat list */}
      {project.openRoles?.length > 0 && (
        <>
          <Hr className="mx-4 mt-2" />
          <SectionLabel emoji="🤝" title="Open Roles" />
          {project.openRoles.map((role, i) => (
            <div key={role}>
              <div className="flex items-center justify-between px-4 py-3">
                <span style={{ fontSize: 13, color: 'var(--text)' }}>{role}</span>
                <motion.button
                  whileTap={{ scale: 0.88 }}
                  style={{
                    fontSize: 12, fontWeight: 600, color: 'var(--accent)',
                    background: 'none', border: '1px solid rgba(249,115,22,.25)',
                    borderRadius: 999, padding: '5px 13px', cursor: 'pointer',
                  }}
                >
                  Apply
                </motion.button>
              </div>
              {i < project.openRoles.length - 1 && <Hr className="mx-4" />}
            </div>
          ))}
        </>
      )}
    </div>
  )
}

// ── Updates Tab ────────────────────────────────────────────────────────────

function UpdatesTab({ project }) {
  if (!project.updates.length) {
    return <Empty emoji="📝" text="No updates yet. Follow to get notified." />
  }
  return (
    <div>
      {project.updates.map((u, i) => (
        <div key={u.id}>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="px-4 py-4"
          >
            <div className="flex items-center justify-between mb-2">
              <span
                style={{
                  fontSize: 10, fontWeight: 700, letterSpacing: '0.06em',
                  color: u.type === 'milestone' ? 'var(--green)' : 'var(--text-3)',
                  textTransform: 'uppercase',
                }}
              >
                {u.type === 'milestone' ? '🏁 Milestone' : '📌 Update'}
              </span>
              <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{u.date}</span>
            </div>
            <p style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>{u.title}</p>
            <p style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 6, lineHeight: 1.6 }}>{u.body}</p>
          </motion.div>
          {i < project.updates.length - 1 && <Hr className="mx-4" />}
        </div>
      ))}
    </div>
  )
}

// ── Discussion Tab ─────────────────────────────────────────────────────────

function DiscussionTab({ project }) {
  const [comment, setComment] = useState('')
  return (
    <div>
      {/* Prompt chips — inline scroll, no box */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pt-4 pb-3">
        {["Would you use this?", "What's unclear?", "Fair price?", "Key feature?"].map(q => (
          <motion.button
            key={q}
            whileTap={{ scale: 0.9 }}
            style={{
              flexShrink: 0, fontSize: 11, fontWeight: 500,
              border: '1px solid var(--hairline)', borderRadius: 999,
              padding: '6px 12px', color: 'var(--text-3)',
              background: 'none', cursor: 'pointer',
            }}
          >
            {q}
          </motion.button>
        ))}
      </div>
      <Hr />

      {project.comments.map((c, i) => (
        <div key={c.id}>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="flex gap-3 px-4 py-4"
          >
            <div
              className="flex-shrink-0 rounded-full flex items-center justify-center"
              style={{ width: 32, height: 32, background: c.user.color, color: '#fff', fontSize: 11, fontWeight: 700 }}
            >
              {c.user.initials}
            </div>
            <div style={{ flex: 1 }}>
              <div className="flex items-center justify-between mb-1">
                <span style={{ fontWeight: 600, fontSize: 12.5, color: 'var(--text)' }}>{c.user.name}</span>
                <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{c.date}</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.5 }}>{c.text}</p>
              {c.helpful && (
                <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--green)', marginTop: 6, display: 'block' }}>
                  ✓ Helpful
                </span>
              )}
            </div>
          </motion.div>
          <Hr className="mx-4" />
        </div>
      ))}

      {/* Comment input — flat, hairline top */}
      <div className="flex items-center gap-3 px-4 py-4">
        <div
          className="rounded-full flex-shrink-0 flex items-center justify-center"
          style={{ width: 32, height: 32, background: 'var(--accent)', color: '#fff', fontSize: 11, fontWeight: 700 }}
        >
          AM
        </div>
        <input
          value={comment}
          onChange={e => setComment(e.target.value)}
          placeholder="Add your feedback…"
          className="flex-1 outline-none bg-transparent"
          style={{ fontSize: 13, color: 'var(--text)', borderBottom: '1px solid var(--hairline)', paddingBottom: 6 }}
        />
        <motion.button
          whileTap={{ scale: 0.84 }}
          style={{ fontSize: 16, color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          →
        </motion.button>
      </div>
    </div>
  )
}

// ── Support Tab ────────────────────────────────────────────────────────────

function SupportTab({ project }) {
  if (!project.isSupportEnabled) {
    return (
      <div>
        <div className="px-4 py-6 text-center">
          <motion.span
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 400 }}
            style={{ fontSize: 38, display: 'block', marginBottom: 12 }}
          >
            🔒
          </motion.span>
          <p style={{ fontWeight: 600, fontSize: 15, color: 'var(--text)' }}>Support not yet open</p>
          <p style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 8, lineHeight: 1.6 }}>
            Validation phase. Support opens once interest thresholds are met.
          </p>
          <div className="mt-5">
            <PrimaryBtn fullWidth onClick={() => {}}>Notify Me When Open</PrimaryBtn>
          </div>
        </div>

        <Hr className="mx-4" />
        <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', letterSpacing: '0.06em', textTransform: 'uppercase', padding: '16px 16px 8px' }}>
          Signal Your Interest
        </p>
        {["I'd use this", "I'd pre-order", "I want beta access", "I'd recommend this"].map((signal, i) => (
          <div key={signal}>
            <motion.button
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              whileTap={{ scale: 0.97 }}
              className="w-full flex items-center gap-3 px-4 py-4"
              style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
            >
              <span style={{ color: 'var(--accent)', fontSize: 16 }}>+</span>
              <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{signal}</span>
            </motion.button>
            <Hr className="mx-4" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div>
      <div className="px-4 py-5">
        <div className="flex items-center gap-2 mb-4">
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--green)' }}>🟢 OPEN</span>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{project.stats.followers} backers</span>
        </div>
        <FundingBar raised={project.supportRaised} goal={project.supportGoal} color="var(--accent)" />
        <div className="mt-5">
          <PrimaryBtn fullWidth onClick={() => {}}>Support This Project</PrimaryBtn>
        </div>
      </div>

      <Hr className="mx-4" />
      <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', letterSpacing: '0.06em', textTransform: 'uppercase', padding: '16px 16px 6px' }}>
        Use of Funds
      </p>
      <p className="px-4 pb-5" style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.65 }}>
        Prototype tooling, material testing, and first small-batch manufacturing run.
      </p>
      <Hr className="mx-4" />
      <p className="px-4 py-4" style={{ fontSize: 12, color: 'var(--text-3)' }}>
        🔐 Creator is verified. Subject to NEO's trust policy.
      </p>
    </div>
  )
}

function Empty({ emoji, text }) {
  return (
    <div className="py-14 flex flex-col items-center text-center px-6">
      <span style={{ fontSize: 36, marginBottom: 12 }}>{emoji}</span>
      <p style={{ fontSize: 14, color: 'var(--text-3)' }}>{text}</p>
    </div>
  )
}
