import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Compass, Rocket, Plus, Users, User, ArrowLeft, Share2, Bell, Search } from 'lucide-react'

// ── Motion presets ─────────────────────────────────────────────────────────

export const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -6, transition: { duration: 0.18, ease: 'easeIn' } },
}

export const listContainer = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.055, delayChildren: 0.05 } },
}

export const listItem = {
  hidden: { opacity: 0, y: 18 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] } },
}

// ── Avatar ─────────────────────────────────────────────────────────────────

export function Avatar({ user, size = 'md' }) {
  const sz = {
    sm:  { w: 28, text: '11px' },
    md:  { w: 36, text: '13px' },
    lg:  { w: 52, text: '18px' },
    xl:  { w: 76, text: '26px' },
  }[size]
  return (
    <div
      className="rounded-full flex items-center justify-center font-semibold flex-shrink-0 select-none"
      style={{ width: sz.w, height: sz.w, background: user?.color || 'var(--accent)', color: '#fff', fontSize: sz.text }}
    >
      {user?.initials || '?'}
    </div>
  )
}

// ── Stage Badge ────────────────────────────────────────────────────────────

const stageMap = {
  Idea:          { bg: 'rgba(120,120,120,.12)', color: '#888' },
  Concept:       { bg: 'rgba(59,130,246,.12)',  color: '#60A5FA' },
  Prototype:     { bg: 'rgba(249,115,22,.12)',  color: '#F97316' },
  Beta:          { bg: 'rgba(234,179,8,.12)',   color: '#EAB308' },
  Manufacturing: { bg: 'rgba(245,158,11,.14)',  color: '#F59E0B' },
  Launched:      { bg: 'rgba(34,197,94,.12)',   color: '#22C55E' },
  'Seeking Support': { bg: 'rgba(249,115,22,.15)', color: '#F97316' },
}

export function StageBadge({ stage, small }) {
  const s = stageMap[stage] || stageMap.Idea
  return (
    <span
      className="font-semibold tracking-wide"
      style={{
        background: s.bg, color: s.color,
        borderRadius: 999,
        fontSize: small ? 10 : 11,
        padding: small ? '3px 8px' : '4px 10px',
        letterSpacing: '0.02em',
      }}
    >
      {stage}
    </span>
  )
}

// ── Interest Score ─────────────────────────────────────────────────────────

export function InterestScore({ score, size = 'md' }) {
  const color = score >= 90 ? 'var(--green)' : score >= 70 ? 'var(--accent)' : 'var(--text-3)'
  if (size === 'sm') return <span style={{ color, fontSize: 12, fontWeight: 700 }}>{score}</span>
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span style={{ color, fontSize: 22, fontWeight: 800, lineHeight: 1 }}>{score}</span>
      <span style={{ color: 'var(--text-3)', fontSize: 9, letterSpacing: '0.08em' }}>SCORE</span>
    </div>
  )
}

// ── Tab Bar ────────────────────────────────────────────────────────────────

export function TabBar({ tabs, active, onChange }) {
  return (
    <div
      className="flex overflow-x-auto no-scrollbar px-4"
      style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg)' }}
    >
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className="relative flex-shrink-0 py-3 px-3 text-sm font-medium"
          style={{ color: active === tab ? 'var(--text)' : 'var(--text-3)' }}
        >
          {tab}
          <AnimatePresence>
            {active === tab && (
              <motion.span
                layoutId="tab-indicator"
                className="absolute bottom-0 left-0 right-0"
                style={{ height: 2, background: 'var(--accent)', borderRadius: 999 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              />
            )}
          </AnimatePresence>
        </button>
      ))}
    </div>
  )
}

// ── Upvote Button (full micro-interaction) ────────────────────────────────

export function UpvoteBtn({ count, active, onToggle, size = 'md' }) {
  const padding = size === 'sm' ? '6px 12px' : '8px 14px'
  return (
    <motion.button
      onClick={onToggle}
      whileTap={{ scale: 0.82 }}
      className="flex items-center gap-1.5 font-semibold"
      style={{
        borderRadius: 999,
        padding,
        border: `1px solid ${active ? 'rgba(249,115,22,.35)' : 'var(--border-hi)'}`,
        background: active ? 'var(--accent-dim)' : 'transparent',
        color: active ? 'var(--accent)' : 'var(--text-3)',
        fontSize: 13,
        transition: 'background 0.2s, color 0.2s, border-color 0.2s',
      }}
    >
      <motion.span
        animate={active ? { scale: [1, 1.6, 0.9, 1.1, 1], rotate: [0, -10, 5, -3, 0] } : { scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 600, damping: 12 }}
        style={{ display: 'inline-flex', lineHeight: 1 }}
      >
        ▲
      </motion.span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={count}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.18 }}
        >
          {formatNum(count)}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

// ── Save Button ────────────────────────────────────────────────────────────

export function SaveBtn({ count, active, onToggle, size = 'md' }) {
  const padding = size === 'sm' ? '6px 12px' : '8px 14px'
  return (
    <motion.button
      onClick={onToggle}
      whileTap={{ scale: 0.82 }}
      className="flex items-center gap-1.5 font-semibold"
      style={{
        borderRadius: 999,
        padding,
        border: `1px solid ${active ? 'rgba(245,194,49,.35)' : 'var(--border-hi)'}`,
        background: active ? 'var(--yellow-dim)' : 'transparent',
        color: active ? 'var(--yellow)' : 'var(--text-3)',
        fontSize: 13,
        transition: 'background 0.2s, color 0.2s, border-color 0.2s',
      }}
    >
      <motion.span
        animate={active ? { scale: [1, 1.5, 0.9, 1.1, 1], y: [0, -4, 2, -1, 0] } : { scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 12 }}
        style={{ display: 'inline-flex', lineHeight: 1 }}
      >
        ⬙
      </motion.span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={count}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.18 }}
        >
          {formatNum(count)}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

// ── Project Card ───────────────────────────────────────────────────────────

export function ProjectCard({ project, rank, index = 0 }) {
  const navigate = useNavigate()
  return (
    <motion.div
      variants={listItem}
      onClick={() => navigate(`/project/${project.id}`)}
      whileTap={{ scale: 0.972 }}
      style={{
        background: 'var(--surface)',
        borderRadius: 'var(--radius-card)',
        border: '1px solid var(--border)',
        overflow: 'hidden',
        cursor: 'pointer',
      }}
    >
      {/* Cover */}
      <div className="relative" style={{ height: 188 }}>
        <div className="absolute inset-0" style={project.coverStyle} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,.65))' }} />

        {rank && (
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 + index * 0.04, type: 'spring', stiffness: 500 }}
            className="absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
            style={{
              background: rank === 1 ? '#F5C231' : rank === 2 ? '#A0A09A' : rank === 3 ? '#B45309' : 'rgba(0,0,0,.55)',
              color: rank <= 3 ? '#000' : '#fff',
              backdropFilter: 'blur(8px)',
            }}
          >
            {rank}
          </motion.div>
        )}

        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
          <span
            className="text-[11px] font-medium"
            style={{
              background: 'rgba(0,0,0,.55)', backdropFilter: 'blur(8px)',
              color: 'rgba(255,255,255,.85)', borderRadius: 8, padding: '4px 9px',
            }}
          >
            {project.category}
          </span>
          <StageBadge stage={project.stage} small />
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <p className="font-semibold line-clamp-1" style={{ color: 'var(--text)', fontSize: 15 }}>{project.title}</p>
        <p className="line-clamp-2 mt-1" style={{ color: 'var(--text-2)', fontSize: 12.5, lineHeight: 1.45 }}>{project.pitch}</p>

        <div className="flex items-center gap-2 mt-3">
          <Avatar user={project.creator} size="sm" />
          <span style={{ color: 'var(--text-3)', fontSize: 12 }}>{project.creator.name}</span>
        </div>

        <div className="flex items-center gap-3 mt-3 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
          <span className="flex items-center gap-1 text-[12px]" style={{ color: 'var(--text-3)' }}>
            <span style={{ color: 'var(--accent)' }}>▲</span> {formatNum(project.stats.upvotes)}
          </span>
          <span className="flex items-center gap-1 text-[12px]" style={{ color: 'var(--text-3)' }}>
            <span style={{ color: 'var(--yellow)' }}>⬙</span> {formatNum(project.stats.saves)}
          </span>
          <span className="flex items-center gap-1 text-[12px]" style={{ color: 'var(--text-3)' }}>
            <span>✦</span> {formatNum(project.stats.comments)}
          </span>
          <div className="ml-auto flex items-center gap-1">
            <span style={{ color: 'var(--text-3)', fontSize: 11 }}>Score</span>
            <InterestScore score={project.interestScore} size="sm" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ── Creator Card ───────────────────────────────────────────────────────────

export function CreatorCard({ creator }) {
  const statusColor = {
    'Open to collaborate': 'var(--green)',
    'Looking for co-founder': 'var(--accent)',
    'Available for freelance': '#60A5FA',
    'Looking for funding': 'var(--accent)',
    'Open to mentor': 'var(--yellow)',
  }[creator.status] || 'var(--text-3)'

  return (
    <motion.div
      variants={listItem}
      whileTap={{ scale: 0.975 }}
      className="flex gap-3 p-4 rounded-[18px]"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
    >
      <Avatar user={creator} size="md" />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-semibold text-[14px]" style={{ color: 'var(--text)' }}>{creator.name}</p>
            <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-3)' }}>{creator.role} · {creator.location}</p>
          </div>
          <motion.button
            whileTap={{ scale: 0.88 }}
            className="flex-shrink-0 text-[12px] font-semibold"
            style={{
              border: '1px solid var(--border-hi)',
              borderRadius: 999,
              padding: '5px 14px',
              color: 'var(--text)',
              background: 'transparent',
            }}
          >
            Follow
          </motion.button>
        </div>
        <p className="text-[12px] mt-1.5 line-clamp-2" style={{ color: 'var(--text-2)', lineHeight: 1.45 }}>{creator.bio}</p>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {creator.skills.slice(0, 3).map(s => (
            <span key={s} className="text-[10px] font-medium" style={{ background: 'var(--surface-2)', color: 'var(--text-3)', borderRadius: 999, padding: '3px 8px', border: '1px solid var(--border)' }}>{s}</span>
          ))}
        </div>
        <div className="flex items-center gap-3 mt-2">
          <span className="text-[11px] font-medium" style={{ color: statusColor }}>● {creator.status}</span>
          <span className="text-[11px]" style={{ color: 'var(--text-3)' }}>{formatNum(creator.followers)} followers</span>
        </div>
      </div>
    </motion.div>
  )
}

// ── Bottom Nav ─────────────────────────────────────────────────────────────

const navItems = [
  { label: 'Explore',   Icon: Compass, to: '/explore'   },
  { label: 'Launchpad', Icon: Rocket,  to: '/launchpad' },
  { label: '',          Icon: Plus,    to: '/create',   isCreate: true },
  { label: 'Network',   Icon: Users,   to: '/network'   },
  { label: 'Profile',   Icon: User,    to: '/profile'   },
]

export function BottomNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <div
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] flex items-center justify-around z-50"
      style={{
        height: 64,
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {navItems.map(({ label, Icon, to, isCreate }) => {
        const isActive = !isCreate && pathname.startsWith(to)

        if (isCreate) {
          return (
            <motion.button
              key={to}
              onClick={() => navigate(to)}
              whileTap={{ scale: 0.86 }}
              className="flex items-center justify-center -mt-6"
              style={{
                width: 52, height: 52,
                borderRadius: '50%',
                background: 'var(--accent)',
                boxShadow: '0 4px 18px var(--accent-glow)',
              }}
            >
              <Icon size={22} color="#fff" strokeWidth={2.5} />
            </motion.button>
          )
        }

        return (
          <motion.button
            key={to}
            onClick={() => navigate(to)}
            whileTap={{ scale: 0.82 }}
            className="flex flex-col items-center justify-center gap-1 flex-1 h-full"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            <motion.div
              animate={isActive ? { y: [0, -3, 0], scale: [1, 1.18, 1] } : {}}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <Icon
                size={21}
                strokeWidth={isActive ? 2.5 : 2}
                style={{ color: isActive ? 'var(--accent)' : 'var(--text-3)' }}
              />
            </motion.div>
            <span
              className="text-[10px] font-medium"
              style={{ color: isActive ? 'var(--accent)' : 'var(--text-3)', letterSpacing: '0.01em' }}
            >
              {label}
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}

// ── Back Header ────────────────────────────────────────────────────────────

export function BackHeader({ right }) {
  const navigate = useNavigate()
  return (
    <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 pt-12 z-10">
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={() => navigate(-1)}
        className="w-10 h-10 rounded-full flex items-center justify-center"
        style={{ background: 'rgba(0,0,0,.52)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,.1)' }}
      >
        <ArrowLeft size={18} color="#F5F5F5" />
      </motion.button>
      {right || <div className="w-10" />}
    </div>
  )
}

// ── Primary Button ─────────────────────────────────────────────────────────

export function PrimaryBtn({ children, onClick, disabled, variant = 'orange', fullWidth }) {
  const styles = {
    orange: { background: 'var(--accent)',  color: '#fff',          glow: 'var(--accent-glow)' },
    yellow: { background: 'var(--yellow)', color: '#000',          glow: 'var(--yellow-dim)' },
    ghost:  { background: 'transparent',   color: 'var(--text)',   glow: 'none', border: '1px solid var(--border-hi)' },
  }
  const s = styles[variant] || styles.orange
  return (
    <motion.button
      onClick={!disabled ? onClick : undefined}
      whileTap={!disabled ? { scale: 0.94 } : {}}
      className="flex items-center justify-center font-semibold"
      style={{
        width: fullWidth ? '100%' : 'auto',
        height: 52,
        borderRadius: 999,
        fontSize: 15,
        padding: '0 28px',
        background: disabled ? 'var(--surface-2)' : s.background,
        color: disabled ? 'var(--text-3)' : s.color,
        boxShadow: disabled ? 'none' : `0 6px 24px ${s.glow}`,
        border: s.border || 'none',
        cursor: disabled ? 'default' : 'pointer',
        transition: 'background 0.2s, box-shadow 0.2s, color 0.2s',
      }}
    >
      {children}
    </motion.button>
  )
}

// ── Funding Bar ────────────────────────────────────────────────────────────

export function FundingBar({ raised, goal, color }) {
  const pct = Math.min(100, Math.round((raised / goal) * 100))
  return (
    <div className="space-y-2">
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border-hi)' }}>
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ background: color || 'var(--accent)' }}
        />
      </div>
      <div className="flex justify-between text-[11px]">
        <span className="font-medium" style={{ color: 'var(--text)' }}>₹{formatAmount(raised)} raised</span>
        <span style={{ color: 'var(--text-3)' }}>{pct}% of ₹{formatAmount(goal)}</span>
      </div>
    </div>
  )
}

// ── Helpers ────────────────────────────────────────────────────────────────

export function formatNum(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k'
  return String(n)
}

function formatAmount(n) {
  if (n >= 100000) return (n / 100000).toFixed(1).replace(/\.0$/, '') + 'L'
  if (n >= 1000) return (n / 1000).toFixed(0) + 'k'
  return String(n)
}
