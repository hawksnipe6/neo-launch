import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Compass, Rocket, Plus, Users, User, ArrowLeft, Share2 } from 'lucide-react'

// ── Motion presets ─────────────────────────────────────────────────────────

export const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.26, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -5, transition: { duration: 0.16, ease: 'easeIn' } },
}

export const listContainer = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
}

export const listItem = {
  hidden: { opacity: 0, y: 14 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.34, ease: [0.16, 1, 0.3, 1] } },
}

// ── Hairline divider ───────────────────────────────────────────────────────

export function Hr({ className = '' }) {
  return (
    <div
      className={className}
      style={{ height: 1, background: 'var(--hairline)' }}
    />
  )
}

// ── Avatar ─────────────────────────────────────────────────────────────────

export function Avatar({ user, size = 'md' }) {
  const sz = { sm: [28, '11px'], md: [36, '13px'], lg: [52, '18px'], xl: [76, '26px'] }
  const [w, fs] = sz[size] || sz.md
  return (
    <div
      className="rounded-full flex items-center justify-center font-semibold flex-shrink-0 select-none"
      style={{ width: w, height: w, background: user?.color || 'var(--accent)', color: '#fff', fontSize: fs }}
    >
      {user?.initials || '?'}
    </div>
  )
}

// ── Stage Badge ────────────────────────────────────────────────────────────

const stageMap = {
  Idea:          { color: 'var(--text-3)' },
  Concept:       { color: '#60A5FA' },
  Prototype:     { color: 'var(--accent)' },
  Beta:          { color: 'var(--yellow)' },
  Manufacturing: { color: '#F59E0B' },
  Launched:      { color: 'var(--green)' },
  'Seeking Support': { color: 'var(--accent)' },
}

export function StageBadge({ stage }) {
  const s = stageMap[stage] || stageMap.Idea
  return (
    <span style={{ color: s.color, fontSize: 11, fontWeight: 600 }}>
      {stage}
    </span>
  )
}

// ── Interest Score ─────────────────────────────────────────────────────────

export function InterestScore({ score, size = 'sm' }) {
  const color = score >= 90 ? 'var(--green)' : score >= 70 ? 'var(--accent)' : 'var(--text-3)'
  if (size === 'sm') return <span style={{ color, fontSize: 12, fontWeight: 700 }}>{score}</span>
  return (
    <div style={{ textAlign: 'center' }}>
      <span style={{ color, fontSize: 22, fontWeight: 800, lineHeight: 1, display: 'block' }}>{score}</span>
      <span style={{ color: 'var(--text-3)', fontSize: 9, letterSpacing: '0.08em' }}>SCORE</span>
    </div>
  )
}

// ── Tab Bar ────────────────────────────────────────────────────────────────

export function TabBar({ tabs, active, onChange }) {
  return (
    <div
      className="flex overflow-x-auto no-scrollbar px-4"
      style={{ borderBottom: '1px solid var(--hairline)', background: 'var(--bg)' }}
    >
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className="relative flex-shrink-0 py-3 px-3 text-[13px] font-medium"
          style={{ color: active === tab ? 'var(--text)' : 'var(--text-3)', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          {tab}
          <AnimatePresence>
            {active === tab && (
              <motion.span
                layoutId="tab-indicator"
                className="absolute bottom-0 left-0 right-0"
                style={{ height: 1.5, background: 'var(--accent)', borderRadius: 999 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              />
            )}
          </AnimatePresence>
        </button>
      ))}
    </div>
  )
}

// ── Upvote Button ─────────────────────────────────────────────────────────

export function UpvoteBtn({ count, active, onToggle, size = 'md' }) {
  return (
    <motion.button
      onClick={onToggle}
      whileTap={{ scale: 0.82 }}
      className="flex items-center gap-1.5"
      style={{
        padding: size === 'sm' ? '5px 11px' : '7px 13px',
        borderRadius: 999,
        border: `1px solid ${active ? 'rgba(249,115,22,.3)' : 'var(--hairline)'}`,
        background: active ? 'var(--accent-dim)' : 'transparent',
        color: active ? 'var(--accent)' : 'var(--text-3)',
        fontSize: 12,
        fontWeight: 600,
        transition: 'background 0.18s, color 0.18s, border-color 0.18s',
        cursor: 'pointer',
      }}
    >
      <motion.span
        animate={active ? { scale: [1, 1.55, 0.9, 1.08, 1], rotate: [0, -10, 5, -2, 0] } : {}}
        transition={{ type: 'spring', stiffness: 600, damping: 12 }}
        style={{ display: 'inline-flex', lineHeight: 1 }}
      >
        ▲
      </motion.span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={count}
          initial={{ opacity: 0, y: -7 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 7 }}
          transition={{ duration: 0.16 }}
        >
          {formatNum(count)}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

// ── Save Button ────────────────────────────────────────────────────────────

export function SaveBtn({ count, active, onToggle, size = 'md' }) {
  return (
    <motion.button
      onClick={onToggle}
      whileTap={{ scale: 0.82 }}
      className="flex items-center gap-1.5"
      style={{
        padding: size === 'sm' ? '5px 11px' : '7px 13px',
        borderRadius: 999,
        border: `1px solid ${active ? 'rgba(245,194,49,.3)' : 'var(--hairline)'}`,
        background: active ? 'var(--yellow-dim)' : 'transparent',
        color: active ? 'var(--yellow)' : 'var(--text-3)',
        fontSize: 12,
        fontWeight: 600,
        transition: 'background 0.18s, color 0.18s, border-color 0.18s',
        cursor: 'pointer',
      }}
    >
      <motion.span
        animate={active ? { scale: [1, 1.5, 0.9, 1.08, 1], y: [0, -3, 2, -1, 0] } : {}}
        transition={{ type: 'spring', stiffness: 500, damping: 12 }}
        style={{ display: 'inline-flex', lineHeight: 1 }}
      >
        ⬙
      </motion.span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={count}
          initial={{ opacity: 0, y: -7 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 7 }}
          transition={{ duration: 0.16 }}
        >
          {formatNum(count)}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

// ── Project Card  (cover variant — Explore / Launchpad) ───────────────────
// No border, no surface background. Cover image floats on page bg.
// Items separated by spacing alone.

export function ProjectCard({ project, rank, index = 0 }) {
  const navigate = useNavigate()
  return (
    <motion.div
      variants={listItem}
      onClick={() => navigate(`/project/${project.id}`)}
      whileTap={{ scale: 0.975 }}
      style={{ cursor: 'pointer' }}
    >
      {/* Cover */}
      <div className="relative overflow-hidden" style={{ borderRadius: 16, height: 192 }}>
        <div className="absolute inset-0" style={project.coverStyle} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 38%, rgba(0,0,0,.62))' }} />

        {rank && (
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.08 + (index || 0) * 0.04, type: 'spring', stiffness: 500 }}
            className="absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-bold"
            style={{
              background: rank === 1 ? '#F5C231' : rank === 2 ? '#A0A09A' : rank === 3 ? '#B45309' : 'rgba(0,0,0,.5)',
              color: rank <= 3 ? '#000' : '#fff',
              backdropFilter: 'blur(8px)',
            }}
          >
            {rank}
          </motion.div>
        )}

        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
          <span style={{ fontSize: 11, fontWeight: 500, background: 'rgba(0,0,0,.5)', backdropFilter: 'blur(8px)', color: 'rgba(255,255,255,.85)', borderRadius: 7, padding: '3px 8px' }}>
            {project.category}
          </span>
          <StageBadge stage={project.stage} />
        </div>
      </div>

      {/* Flat text block under cover — no box */}
      <div className="px-1 pt-2.5 pb-4">
        <div className="flex items-start justify-between gap-2">
          <p className="font-semibold leading-snug" style={{ color: 'var(--text)', fontSize: 15, flex: 1 }}>{project.title}</p>
          <InterestScore score={project.interestScore} size="sm" />
        </div>
        <p className="mt-1 line-clamp-2" style={{ color: 'var(--text-2)', fontSize: 12.5, lineHeight: 1.45 }}>{project.pitch}</p>

        <div className="flex items-center gap-3 mt-2.5">
          <Avatar user={project.creator} size="sm" />
          <span style={{ color: 'var(--text-3)', fontSize: 12 }}>{project.creator.name}</span>
          <div className="ml-auto flex items-center gap-3" style={{ color: 'var(--text-3)', fontSize: 12 }}>
            <span><span style={{ color: 'var(--accent)' }}>▲</span> {formatNum(project.stats.upvotes)}</span>
            <span><span style={{ color: 'var(--yellow)' }}>⬙</span> {formatNum(project.stats.saves)}</span>
            <span>✦ {formatNum(project.stats.comments)}</span>
          </div>
        </div>
      </div>

      {/* hairline at bottom */}
      <Hr />
    </motion.div>
  )
}

// ── Project List Row (flat — Profile / list views) ─────────────────────────

export function ProjectRow({ project, index = 0 }) {
  const navigate = useNavigate()
  return (
    <motion.div variants={listItem}>
      <motion.div
        onClick={() => navigate(`/project/${project.id}`)}
        whileTap={{ scale: 0.984 }}
        className="py-4 px-4"
        style={{ cursor: 'pointer' }}
      >
        <div className="flex items-start gap-3">
          {/* Tiny cover thumbnail */}
          <div className="flex-shrink-0 overflow-hidden" style={{ width: 52, height: 52, borderRadius: 10 }}>
            <div className="w-full h-full" style={project.coverStyle} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <p className="font-semibold text-[14px] line-clamp-1" style={{ color: 'var(--text)' }}>{project.title}</p>
              <StageBadge stage={project.stage} />
            </div>
            <p className="text-[12.5px] mt-0.5 line-clamp-1" style={{ color: 'var(--text-2)' }}>{project.pitch}</p>
            <div className="flex items-center gap-3 mt-1.5" style={{ color: 'var(--text-3)', fontSize: 11.5 }}>
              <span><span style={{ color: 'var(--accent)' }}>▲</span> {formatNum(project.stats.upvotes)}</span>
              <span><span style={{ color: 'var(--yellow)' }}>⬙</span> {formatNum(project.stats.saves)}</span>
              <span>✦ {formatNum(project.stats.comments)}</span>
              <span className="ml-auto" style={{ color: 'var(--text-3)' }}>{formatNum(project.stats.views)} views</span>
            </div>
          </div>
        </div>
      </motion.div>
      <Hr className="mx-4" />
    </motion.div>
  )
}

// ── Creator Row (flat — Network) ───────────────────────────────────────────

export function CreatorRow({ creator }) {
  const statusColor = {
    'Open to collaborate': 'var(--green)',
    'Looking for co-founder': 'var(--accent)',
    'Available for freelance': '#60A5FA',
    'Looking for funding': 'var(--accent)',
    'Open to mentor': 'var(--yellow)',
  }[creator.status] || 'var(--text-3)'

  return (
    <motion.div variants={listItem}>
      <div className="flex items-start gap-3 py-4 px-4">
        <Avatar user={creator} size="md" />
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-semibold text-[14px]" style={{ color: 'var(--text)' }}>{creator.name}</p>
              <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-3)' }}>{creator.role} · {creator.location}</p>
            </div>
            <motion.button
              whileTap={{ scale: 0.86 }}
              className="flex-shrink-0 text-[12px] font-semibold"
              style={{
                padding: '6px 14px', borderRadius: 999,
                border: '1px solid var(--hairline)',
                color: 'var(--text)',
                background: 'transparent',
                cursor: 'pointer',
              }}
            >
              Follow
            </motion.button>
          </div>

          <p className="text-[12px] mt-1.5 line-clamp-2" style={{ color: 'var(--text-2)', lineHeight: 1.45 }}>{creator.bio}</p>

          <div className="flex items-center gap-2 mt-2 flex-wrap">
            {creator.skills.slice(0, 3).map(s => (
              <span key={s} className="text-[11px]" style={{ color: 'var(--text-3)' }}>{s}</span>
            ))}
            {creator.skills.length > 3 && <span style={{ color: 'var(--text-3)', fontSize: 11 }}>+{creator.skills.length - 3}</span>}
          </div>

          <p className="text-[11.5px] font-medium mt-1.5" style={{ color: statusColor }}>
            ● {creator.status}
          </p>
        </div>
      </div>
      <Hr className="mx-4" />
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
        background: 'var(--bg)',
        borderTop: '1px solid var(--hairline)',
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
                width: 50, height: 50, borderRadius: '50%',
                background: 'var(--accent)',
                boxShadow: '0 4px 18px var(--accent-glow)',
                border: 'none', cursor: 'pointer',
              }}
            >
              <Icon size={21} color="#fff" strokeWidth={2.5} />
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
              animate={isActive ? { y: [0, -3, 0], scale: [1, 1.16, 1] } : {}}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <Icon
                size={21}
                strokeWidth={isActive ? 2.5 : 1.8}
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
        whileTap={{ scale: 0.84 }}
        onClick={() => navigate(-1)}
        className="w-10 h-10 rounded-full flex items-center justify-center"
        style={{ background: 'rgba(0,0,0,.5)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,.1)' }}
      >
        <ArrowLeft size={17} color="#F5F5F5" />
      </motion.button>
      {right || <div style={{ width: 40 }} />}
    </div>
  )
}

// ── Primary Button ─────────────────────────────────────────────────────────

export function PrimaryBtn({ children, onClick, disabled, variant = 'orange', fullWidth }) {
  const map = {
    orange: { bg: 'var(--accent)',   fg: '#fff',          glow: 'var(--accent-glow)' },
    yellow: { bg: 'var(--yellow)',   fg: '#000',          glow: 'var(--yellow-dim)' },
    ghost:  { bg: 'transparent',    fg: 'var(--text)',   glow: 'none', border: '1px solid var(--hairline)' },
  }
  const s = map[variant] || map.orange
  return (
    <motion.button
      onClick={!disabled ? onClick : undefined}
      whileTap={!disabled ? { scale: 0.94 } : {}}
      className="flex items-center justify-center font-semibold"
      style={{
        width: fullWidth ? '100%' : 'auto',
        height: 50,
        borderRadius: 999,
        fontSize: 14,
        padding: '0 26px',
        background: disabled ? 'var(--surface-2)' : s.bg,
        color: disabled ? 'var(--text-3)' : s.fg,
        boxShadow: disabled ? 'none' : `0 5px 20px ${s.glow}`,
        border: s.border || 'none',
        cursor: disabled ? 'default' : 'pointer',
        transition: 'background 0.18s, box-shadow 0.18s',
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
      <div style={{ height: 2, borderRadius: 999, background: 'var(--hairline)', overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ height: '100%', background: color || 'var(--accent)', borderRadius: 999 }}
        />
      </div>
      <div className="flex justify-between" style={{ fontSize: 11 }}>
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
