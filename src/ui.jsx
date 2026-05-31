import { useNavigate, useLocation } from 'react-router-dom'
import { Compass, Rocket, Plus, Users, User, ArrowLeft, Share2, Bell, Search } from 'lucide-react'

// ─── Avatar ──────────────────────────────────────────────────────────────────

export function Avatar({ user, size = 'md' }) {
  const sizes = { sm: 'w-7 h-7 text-[11px]', md: 'w-9 h-9 text-[13px]', lg: 'w-14 h-14 text-[20px]', xl: 'w-20 h-20 text-[28px]' }
  return (
    <div
      className={`${sizes[size]} rounded-full flex items-center justify-center font-semibold flex-shrink-0`}
      style={{ background: user?.color || '#8B5CF6', color: '#fff' }}
    >
      {user?.initials || '?'}
    </div>
  )
}

// ─── Stage Badge ─────────────────────────────────────────────────────────────

const stageStyles = {
  Idea:        { bg: '#1C1C1C', text: '#9CA3AF' },
  Concept:     { bg: '#1E3A5F', text: '#60A5FA' },
  Prototype:   { bg: '#2E1065', text: '#A78BFA' },
  Beta:        { bg: '#451A03', text: '#FB923C' },
  Manufacturing: { bg: '#431407', text: '#F97316' },
  Launched:    { bg: '#14532D', text: '#4ADE80' },
  'Seeking Support': { bg: '#1e1b4b', text: '#818CF8' },
}

export function StageBadge({ stage, small }) {
  const s = stageStyles[stage] || stageStyles['Idea']
  return (
    <span
      className={`font-medium rounded-full ${small ? 'text-[10px] px-2 py-0.5' : 'text-[11px] px-2.5 py-1'}`}
      style={{ background: s.bg, color: s.text }}
    >
      {stage}
    </span>
  )
}

// ─── Interest Score ───────────────────────────────────────────────────────────

export function InterestScore({ score, size = 'md' }) {
  const color = score >= 90 ? '#22C55E' : score >= 70 ? '#8B5CF6' : '#737373'
  if (size === 'sm') {
    return (
      <span className="text-[11px] font-semibold" style={{ color }}>
        {score}
      </span>
    )
  }
  return (
    <div className="flex flex-col items-center">
      <span className="text-2xl font-bold" style={{ color }}>{score}</span>
      <span className="text-[10px] text-[#737373] mt-0.5">Score</span>
    </div>
  )
}

// ─── Tab Bar ─────────────────────────────────────────────────────────────────

export function TabBar({ tabs, active, onChange }) {
  return (
    <div className="flex overflow-x-auto no-scrollbar border-b border-[#1E1E1E] px-4 bg-[#0A0A0A]">
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`flex-shrink-0 pb-3 pt-3 px-3 text-sm font-medium transition-colors relative ${
            active === tab ? 'text-[#F5F5F5]' : 'text-[#555555]'
          }`}
        >
          {tab}
          {active === tab && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#8B5CF6] rounded-full" />
          )}
        </button>
      ))}
    </div>
  )
}

// ─── Project Card ─────────────────────────────────────────────────────────────

export function ProjectCard({ project, rank }) {
  const navigate = useNavigate()
  return (
    <div
      onClick={() => navigate(`/project/${project.id}`)}
      className="bg-[#111111] rounded-2xl overflow-hidden border border-[#1E1E1E] active:scale-[0.98] transition-transform cursor-pointer"
    >
      {/* Cover */}
      <div className="relative h-[180px]" style={project.coverStyle}>
        {rank && (
          <div className={`absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
            ${rank === 1 ? 'bg-[#EAB308] text-black' : rank === 2 ? 'bg-[#9CA3AF] text-black' : rank === 3 ? 'bg-[#B45309] text-white' : 'bg-[#111111]/80 text-[#F5F5F5]'}`}
          >
            {rank}
          </div>
        )}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
          <span className="text-[11px] font-medium bg-black/60 text-[#CCCCCC] px-2 py-1 rounded-md backdrop-blur-sm">
            {project.category}
          </span>
          <StageBadge stage={project.stage} small />
        </div>
      </div>

      {/* Body */}
      <div className="p-3.5">
        <h3 className="font-semibold text-[#F5F5F5] text-[15px] leading-tight">{project.title}</h3>
        <p className="text-[#737373] text-[12.5px] mt-1 leading-snug line-clamp-2">{project.pitch}</p>

        <div className="flex items-center gap-2 mt-2.5">
          <Avatar user={project.creator} size="sm" />
          <span className="text-[#555555] text-[12px]">{project.creator.name}</span>
        </div>

        <div className="flex items-center gap-3 mt-2.5 pt-2.5 border-t border-[#1A1A1A]">
          <StatChip icon="▲" value={project.stats.upvotes} color="#F97316" />
          <StatChip icon="⬙" value={project.stats.saves} color="#EAB308" />
          <StatChip icon="✦" value={project.stats.comments} color="#737373" />
          <div className="ml-auto flex items-center gap-1">
            <span className="text-[11px] text-[#555555]">Score</span>
            <InterestScore score={project.interestScore} size="sm" />
          </div>
        </div>
      </div>
    </div>
  )
}

function StatChip({ icon, value, color }) {
  return (
    <span className="flex items-center gap-1 text-[12px]" style={{ color }}>
      <span>{icon}</span>
      <span className="text-[#555555]">{formatNum(value)}</span>
    </span>
  )
}

// ─── Creator Card ──────────────────────────────────────────────────────────────

export function CreatorCard({ creator }) {
  const statusColors = {
    'Open to collaborate': '#22C55E',
    'Looking for co-founder': '#8B5CF6',
    'Available for freelance': '#3B82F6',
    'Looking for funding': '#F97316',
    'Open to mentor': '#EAB308',
    default: '#737373',
  }
  const statusColor = statusColors[creator.status] || statusColors.default

  return (
    <div className="bg-[#111111] rounded-2xl p-4 border border-[#1E1E1E] flex gap-3">
      <Avatar user={creator} size="md" />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-semibold text-[#F5F5F5] text-[14px]">{creator.name}</p>
            <p className="text-[#555555] text-[12px]">{creator.role} · {creator.location}</p>
          </div>
          <button className="flex-shrink-0 text-[12px] font-medium border border-[#2A2A2A] rounded-full px-3 py-1 text-[#F5F5F5] active:bg-[#1E1E1E]">
            Follow
          </button>
        </div>
        <p className="text-[#737373] text-[12px] mt-1.5 line-clamp-2">{creator.bio}</p>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {creator.skills.slice(0, 3).map(s => (
            <span key={s} className="text-[10px] bg-[#1A1A1A] text-[#737373] px-2 py-0.5 rounded-full border border-[#222]">{s}</span>
          ))}
        </div>
        <div className="flex items-center gap-3 mt-2">
          <span className="text-[11px]" style={{ color: statusColor }}>● {creator.status}</span>
          <span className="text-[11px] text-[#444]">{formatNum(creator.followers)} followers</span>
        </div>
      </div>
    </div>
  )
}

// ─── Page Header ──────────────────────────────────────────────────────────────

export function PageHeader({ title, subtitle, right }) {
  return (
    <div className="px-4 pt-12 pb-3 flex items-end justify-between">
      <div>
        <h1 className="text-[22px] font-bold text-[#F5F5F5] tracking-tight">{title}</h1>
        {subtitle && <p className="text-[13px] text-[#555555] mt-0.5">{subtitle}</p>}
      </div>
      {right}
    </div>
  )
}

// ─── Bottom Nav ───────────────────────────────────────────────────────────────

export function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()
  const path = location.pathname

  const items = [
    { label: 'Explore',   icon: Compass,  to: '/explore'   },
    { label: 'Launchpad', icon: Rocket,   to: '/launchpad' },
    { label: '',          icon: Plus,     to: '/create',   isCreate: true },
    { label: 'Network',   icon: Users,    to: '/network'   },
    { label: 'Profile',   icon: User,     to: '/profile'   },
  ]

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-[#0D0D0D] border-t border-[#1A1A1A] flex items-center justify-around px-2 h-16 z-50">
      {items.map((item, i) => {
        const Icon = item.icon
        const isActive = path.startsWith(item.to) && !item.isCreate
        if (item.isCreate) {
          return (
            <button
              key={i}
              onClick={() => navigate(item.to)}
              className="w-12 h-12 rounded-full bg-[#8B5CF6] flex items-center justify-center -mt-5 shadow-lg shadow-[#8B5CF6]/30 active:scale-95 transition-transform"
            >
              <Icon size={22} color="#fff" strokeWidth={2.5} />
            </button>
          )
        }
        return (
          <button
            key={i}
            onClick={() => navigate(item.to)}
            className="flex flex-col items-center gap-1 flex-1 py-2 active:opacity-60"
          >
            <Icon size={20} color={isActive ? '#8B5CF6' : '#444'} strokeWidth={isActive ? 2.5 : 2} />
            <span className={`text-[10px] font-medium ${isActive ? 'text-[#8B5CF6]' : 'text-[#444]'}`}>
              {item.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

// ─── Back Header ──────────────────────────────────────────────────────────────

export function BackHeader({ title, right }) {
  const navigate = useNavigate()
  return (
    <div className="flex items-center justify-between px-4 pt-12 pb-3">
      <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full bg-[#1A1A1A] flex items-center justify-center active:bg-[#222]">
        <ArrowLeft size={18} color="#F5F5F5" />
      </button>
      {title && <span className="text-[15px] font-semibold text-[#F5F5F5]">{title}</span>}
      {right || <div className="w-9" />}
    </div>
  )
}

// ─── Progress Bar ──────────────────────────────────────────────────────────────

export function FundingBar({ raised, goal, accentColor }) {
  const pct = Math.min(100, Math.round((raised / goal) * 100))
  return (
    <div className="space-y-1.5">
      <div className="h-1.5 bg-[#1E1E1E] rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: accentColor || '#8B5CF6' }} />
      </div>
      <div className="flex justify-between text-[11px]">
        <span className="text-[#F5F5F5] font-medium">₹{formatAmount(raised)} raised</span>
        <span className="text-[#555]">{pct}% of ₹{formatAmount(goal)}</span>
      </div>
    </div>
  )
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function formatNum(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k'
  return String(n)
}

function formatAmount(n) {
  if (n >= 100000) return (n / 100000).toFixed(1).replace(/\.0$/, '') + 'L'
  if (n >= 1000) return (n / 1000).toFixed(0) + 'k'
  return String(n)
}
