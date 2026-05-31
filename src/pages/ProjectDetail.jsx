import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Share2 } from 'lucide-react'
import { projects } from '../data'
import { TabBar, StageBadge, Avatar, FundingBar, BackHeader, formatNum } from '../ui'

const TABS = ['Overview', 'Updates', 'Discussion', 'Support']

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find(p => p.id === id) || projects[0]
  const [tab, setTab] = useState('Overview')
  const [upvoted, setUpvoted] = useState(false)
  const [saved, setSaved] = useState(false)
  const [following, setFollowing] = useState(false)

  const upvotes = project.stats.upvotes + (upvoted ? 1 : 0)
  const saves = project.stats.saves + (saved ? 1 : 0)

  return (
    <div className="flex flex-col min-h-svh bg-[#0A0A0A]">
      {/* Fixed header over cover */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 pt-12">
        <BackHeader
          right={
            <button className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center">
              <Share2 size={16} color="#F5F5F5" />
            </button>
          }
        />
      </div>

      {/* Cover Hero */}
      <div className="relative h-[300px] flex-shrink-0" style={project.coverStyle}>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/20 to-transparent" />

        {/* Project info overlay */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-medium bg-black/60 text-[#CCCCCC] px-2 py-1 rounded-md backdrop-blur-sm">
              {project.category}
            </span>
            <StageBadge stage={project.stage} small />
            {project.isLaunchpadEntry && (
              <span className="text-[10px] font-semibold bg-[#EAB308]/20 text-[#EAB308] px-2 py-1 rounded-md">
                🚀 #{project.launchpadRank} Launchpad
              </span>
            )}
          </div>
          <h1 className="text-[24px] font-bold text-white leading-tight">{project.title}</h1>
          <p className="text-[#CCCCCC]/80 text-[13px] mt-1">{project.pitch}</p>
        </div>
      </div>

      {/* Creator + Actions Row */}
      <div className="px-4 py-3 flex items-center gap-3 border-b border-[#1E1E1E]">
        <Avatar user={project.creator} size="md" />
        <div className="flex-1">
          <p className="text-[#F5F5F5] font-medium text-[14px]">{project.creator.name}</p>
          <p className="text-[#555] text-[12px]">{project.creator.role}</p>
        </div>
        <button
          onClick={() => setFollowing(f => !f)}
          className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
            following
              ? 'bg-[#1E1E1E] text-[#737373] border border-[#2A2A2A]'
              : 'bg-[#8B5CF6] text-white'
          }`}
        >
          {following ? 'Following' : 'Follow'}
        </button>
      </div>

      {/* Stats Row */}
      <div className="px-4 py-3 flex items-center gap-4 border-b border-[#1E1E1E]">
        <button
          onClick={() => setUpvoted(u => !u)}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 border transition-all ${
            upvoted ? 'border-[#F97316]/40 bg-[#F97316]/10 text-[#F97316]' : 'border-[#222] text-[#737373]'
          }`}
        >
          <span className="text-sm">▲</span>
          <span className="text-[13px] font-medium">{formatNum(upvotes)}</span>
        </button>

        <button
          onClick={() => setSaved(s => !s)}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 border transition-all ${
            saved ? 'border-[#EAB308]/40 bg-[#EAB308]/10 text-[#EAB308]' : 'border-[#222] text-[#737373]'
          }`}
        >
          <span className="text-sm">⬙</span>
          <span className="text-[13px] font-medium">{formatNum(saves)}</span>
        </button>

        <div className="flex items-center gap-1.5 text-[#555]">
          <span className="text-sm">✦</span>
          <span className="text-[13px]">{formatNum(project.stats.comments)}</span>
        </div>

        <div className="flex items-center gap-1.5 text-[#555] ml-auto">
          <span className="text-[13px]">👁</span>
          <span className="text-[13px]">{formatNum(project.stats.views)}</span>
        </div>

        <div className="flex flex-col items-center">
          <span className="text-[18px] font-bold" style={{ color: project.interestScore >= 90 ? '#22C55E' : '#8B5CF6' }}>
            {project.interestScore}
          </span>
          <span className="text-[9px] text-[#444] -mt-0.5">SCORE</span>
        </div>
      </div>

      {/* Tabs */}
      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto pb-8">
        {tab === 'Overview' && <OverviewTab project={project} />}
        {tab === 'Updates' && <UpdatesTab project={project} />}
        {tab === 'Discussion' && <DiscussionTab project={project} />}
        {tab === 'Support' && <SupportTab project={project} />}
      </div>
    </div>
  )
}

// ─── Overview Tab ──────────────────────────────────────────────────────────────

function OverviewTab({ project }) {
  return (
    <div className="p-4 space-y-5">
      <Section title="The Problem" emoji="⚠️">
        <p className="text-[#AAAAAA] text-[14px] leading-relaxed">{project.problem}</p>
      </Section>

      <Section title="The Solution" emoji="💡">
        <p className="text-[#AAAAAA] text-[14px] leading-relaxed">{project.solution}</p>
      </Section>

      <Section title="Why Now" emoji="⚡">
        <p className="text-[#AAAAAA] text-[14px] leading-relaxed">{project.whyNow}</p>
      </Section>

      {/* Roadmap */}
      <Section title="Roadmap" emoji="🗺️">
        <div className="space-y-2.5 mt-1">
          {project.roadmapSteps.map((step, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-[11px] font-bold ${
                i < project.currentStep
                  ? 'bg-[#22C55E] text-black'
                  : i === project.currentStep
                  ? 'bg-[#8B5CF6] text-white'
                  : 'bg-[#1E1E1E] text-[#555]'
              }`}>
                {i < project.currentStep ? '✓' : i + 1}
              </div>
              <span className={`text-[13px] ${i <= project.currentStep ? 'text-[#F5F5F5]' : 'text-[#444]'}`}>{step}</span>
              {i === project.currentStep && (
                <span className="ml-auto text-[10px] font-semibold bg-[#8B5CF6]/20 text-[#A78BFA] px-2 py-0.5 rounded-full">Current</span>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Open Roles */}
      {project.openRoles?.length > 0 && (
        <Section title="Open Roles" emoji="🤝">
          <div className="space-y-2 mt-1">
            {project.openRoles.map(role => (
              <div key={role} className="flex items-center justify-between bg-[#1A1A1A] rounded-xl p-3 border border-[#222]">
                <span className="text-[#F5F5F5] text-[13px] font-medium">{role}</span>
                <button className="text-[12px] font-semibold text-[#8B5CF6] bg-[#8B5CF6]/10 rounded-full px-3 py-1">
                  Apply
                </button>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* What creator needs */}
      <Section title="What I Need" emoji="📣">
        <GoalChip goal={project.goal} />
      </Section>
    </div>
  )
}

function Section({ title, emoji, children }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2.5">
        <span className="text-base">{emoji}</span>
        <h3 className="font-semibold text-[#F5F5F5] text-[15px]">{title}</h3>
      </div>
      {children}
    </div>
  )
}

function GoalChip({ goal }) {
  const map = {
    'validate-idea':       { label: 'Feedback & Validation', color: '#3B82F6', bg: '#1E3A5F20' },
    'find-collaborators':  { label: 'Looking for Collaborators', color: '#8B5CF6', bg: '#4c1d9520' },
    'raise-support':       { label: 'Open for Support', color: '#22C55E', bg: '#14532d20' },
    'build-waitlist':      { label: 'Building Waitlist', color: '#F97316', bg: '#43140720' },
  }
  const g = map[goal] || map['validate-idea']
  return (
    <span className="text-[13px] font-medium px-3 py-1.5 rounded-full border" style={{ color: g.color, borderColor: g.color + '40', background: g.bg }}>
      {g.label}
    </span>
  )
}

// ─── Updates Tab ──────────────────────────────────────────────────────────────

function UpdatesTab({ project }) {
  if (!project.updates.length) {
    return <EmptyState emoji="📝" text="No updates yet. Follow to get notified when the creator posts." />
  }
  return (
    <div className="p-4 space-y-4">
      {project.updates.map(u => (
        <div key={u.id} className="bg-[#111] border border-[#1E1E1E] rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
              u.type === 'milestone' ? 'bg-[#22C55E]/15 text-[#4ADE80]' : 'bg-[#1E1E1E] text-[#737373]'
            }`}>
              {u.type === 'milestone' ? '🏁 Milestone' : '📌 Update'}
            </span>
            <span className="text-[#444] text-[11px]">{u.date}</span>
          </div>
          <h4 className="font-semibold text-[#F5F5F5] text-[14px]">{u.title}</h4>
          <p className="text-[#737373] text-[13px] mt-1.5 leading-relaxed">{u.body}</p>
        </div>
      ))}
    </div>
  )
}

// ─── Discussion Tab ───────────────────────────────────────────────────────────

function DiscussionTab({ project }) {
  const [comment, setComment] = useState('')

  if (!project.comments.length && !comment) {
    return (
      <div className="p-4">
        <EmptyState emoji="💬" text="Be the first to share feedback on this project." />
        <CommentInput value={comment} onChange={setComment} />
      </div>
    )
  }

  return (
    <div className="p-4 space-y-3">
      {/* Prompts */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {['Would you use this?', 'What\'s unclear?', 'Fair price?', 'Key feature?'].map(q => (
          <button key={q} className="flex-shrink-0 text-[11px] text-[#737373] border border-[#222] rounded-full px-3 py-1.5 active:bg-[#1A1A1A]">
            {q}
          </button>
        ))}
      </div>

      {project.comments.map(c => (
        <div key={c.id} className="flex gap-3">
          <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-[11px] font-semibold"
            style={{ background: c.user.color, color: '#fff' }}>
            {c.user.initials}
          </div>
          <div className="flex-1 bg-[#111] border border-[#1E1E1E] rounded-2xl rounded-tl-sm p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[12px] font-semibold text-[#F5F5F5]">{c.user.name}</span>
              <span className="text-[11px] text-[#444]">{c.date}</span>
            </div>
            <p className="text-[#AAAAAA] text-[13px] leading-snug">{c.text}</p>
            {c.helpful && (
              <span className="mt-1.5 inline-block text-[10px] text-[#22C55E] bg-[#22C55E]/10 px-2 py-0.5 rounded-full">✓ Marked helpful</span>
            )}
          </div>
        </div>
      ))}

      <CommentInput value={comment} onChange={setComment} />
    </div>
  )
}

function CommentInput({ value, onChange }) {
  return (
    <div className="mt-3 flex gap-2">
      <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-[11px] font-semibold bg-[#8B5CF6] text-white">
        AM
      </div>
      <div className="flex-1 flex gap-2">
        <input
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="Add your feedback..."
          className="flex-1 bg-[#111] border border-[#1E1E1E] rounded-xl px-3 py-2.5 text-[13px] text-[#F5F5F5] placeholder-[#444] outline-none focus:border-[#8B5CF6]/50"
        />
        <button className="w-9 h-9 rounded-xl bg-[#8B5CF6]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
          <span className="text-[#8B5CF6] text-lg">→</span>
        </button>
      </div>
    </div>
  )
}

// ─── Support Tab ──────────────────────────────────────────────────────────────

function SupportTab({ project }) {
  if (!project.isSupportEnabled) {
    return (
      <div className="p-4 space-y-4">
        <div className="bg-[#111] border border-[#1E1E1E] rounded-2xl p-5 text-center">
          <span className="text-3xl block mb-3">🔒</span>
          <p className="text-[#F5F5F5] font-semibold text-[15px]">Support not yet open</p>
          <p className="text-[#555] text-[13px] mt-1.5 leading-relaxed">
            This project is still in the validation phase. Support will open once the creator reaches their goal.
          </p>
          <button className="mt-4 bg-[#8B5CF6] text-white rounded-full px-6 py-2.5 text-[14px] font-semibold w-full">
            Notify Me When Open
          </button>
        </div>

        {/* Interest signal */}
        <div className="bg-[#111] border border-[#1E1E1E] rounded-2xl p-4">
          <p className="text-[#F5F5F5] font-semibold text-[14px] mb-3">Signal your interest</p>
          <div className="space-y-2">
            {["I'd use this", "I'd pre-order", "I'd recommend this", "I want beta access"].map(signal => (
              <button key={signal} className="w-full text-left text-[13px] text-[#737373] bg-[#1A1A1A] border border-[#222] rounded-xl px-4 py-3 active:bg-[#222] flex items-center gap-2">
                <span className="text-[#8B5CF6]">+</span> {signal}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-4">
      <div className="bg-[#111] border border-[#1E1E1E] rounded-2xl p-4">
        <p className="text-[#22C55E] text-[12px] font-semibold mb-3">🟢 Support is Open</p>
        <FundingBar raised={project.supportRaised} goal={project.supportGoal} accentColor={project.accentColor} />
        <p className="text-[#555] text-[12px] mt-2">{project.stats.followers} backers so far</p>
      </div>

      <button className="w-full py-4 bg-[#8B5CF6] rounded-2xl text-white font-semibold text-[15px]">
        Support This Project
      </button>

      <div className="bg-[#111] border border-[#1E1E1E] rounded-2xl p-4 space-y-3">
        <p className="text-[#F5F5F5] font-semibold text-[14px]">How funds will be used</p>
        <p className="text-[#737373] text-[13px] leading-relaxed">
          Support goes towards prototype tooling, material testing, and the first small-batch manufacturing run.
        </p>
        <div className="border-t border-[#1E1E1E] pt-3 flex items-center gap-2">
          <span className="text-[#555] text-[12px]">⚠️</span>
          <p className="text-[#555] text-[12px]">
            Creator is verified. All projects are subject to NEO's trust policy.
          </p>
        </div>
      </div>
    </div>
  )
}

function EmptyState({ emoji, text }) {
  return (
    <div className="py-12 flex flex-col items-center text-center px-6">
      <span className="text-3xl mb-3">{emoji}</span>
      <p className="text-[#555] text-[14px] leading-relaxed">{text}</p>
    </div>
  )
}
