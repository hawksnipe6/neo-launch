import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const ROLES = [
  { id: 'designer', emoji: '✏️', label: 'Product Designer', hook: 'Get concepts in front of real investors' },
  { id: 'maker',    emoji: '⚙️', label: 'Maker',            hook: 'Turn builds into real products' },
  { id: 'founder',  emoji: '🚀', label: 'Founder',          hook: 'Validate before you spend a year building' },
  { id: 'investor', emoji: '📈', label: 'Investor',         hook: 'Find signal before it becomes a deal' },
  { id: 'creative', emoji: '🎨', label: 'Creative',         hook: 'Build a practice that attracts the right work' },
  { id: 'explorer', emoji: '👁', label: 'Explorer',         hook: 'Discover what is being built right now' },
]

const INTERESTS = [
  'Product Design', 'Hardware', 'AI Tools', 'Furniture',
  'Apps & SaaS', 'Sustainability', 'Student Projects', 'Open Source', 'Consumer Goods',
]

const STATS = [
  { value: '2,400+', label: 'Projects' },
  { value: '8k',     label: 'Creators' },
  { value: '₹12Cr',  label: 'Raised' },
]

const slide = (dir = 1) => ({
  initial: { x: dir * 40, opacity: 0 },
  animate: { x: 0, opacity: 1, transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] } },
  exit:    { x: dir * -40, opacity: 0, transition: { duration: 0.22, ease: 'easeIn' } },
})

export default function Onboarding({ onComplete }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)   // 0=welcome, 1=role, 2=interests
  const [role, setRole] = useState(null)
  const [picked, setPicked] = useState([])

  function toggleInterest(i) {
    setPicked(p => p.includes(i) ? p.filter(x => x !== i) : [...p, i])
  }

  function finish() {
    onComplete()
    navigate('/explore', { replace: true })
  }

  return (
    <div className="min-h-svh flex flex-col" style={{ background: '#080808', overflow: 'hidden' }}>
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(249,115,22,.13) 0%, transparent 70%)',
        }}
      />

      <AnimatePresence mode="wait" initial={false}>
        {step === 0 && <WelcomeScreen key="welcome" onNext={() => setStep(1)} />}
        {step === 1 && <RoleScreen    key="role"    role={role} setRole={setRole} onNext={() => role && setStep(2)} />}
        {step === 2 && <InterestScreen key="interests" picked={picked} toggle={toggleInterest} onFinish={finish} />}
      </AnimatePresence>

      {/* Step dots */}
      {step > 0 && (
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2">
          {[1, 2].map(i => (
            <motion.div
              key={i}
              animate={{ width: step === i ? 22 : 7, background: step >= i ? 'var(--accent)' : 'var(--border-hi)' }}
              transition={{ duration: 0.25 }}
              style={{ height: 7, borderRadius: 99 }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

// ── Welcome ────────────────────────────────────────────────────────────────

function WelcomeScreen({ onNext }) {
  return (
    <motion.div
      className="flex flex-col flex-1 px-6 pt-20 pb-24 relative z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Logo */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 500, damping: 22 }}
        className="flex items-center gap-2.5 mb-14"
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-[17px]"
          style={{ background: 'var(--accent)', color: '#fff', boxShadow: '0 6px 24px var(--accent-glow)' }}
        >
          N
        </div>
        <span className="font-bold text-[20px] tracking-tight" style={{ color: 'var(--text)' }}>NEO</span>
      </motion.div>

      {/* Headline */}
      <div className="flex-1">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-bold leading-tight"
          style={{ fontSize: 38, color: 'var(--text)', letterSpacing: '-0.02em' }}
        >
          Build in public.<br />
          <span style={{ color: 'var(--accent)' }}>Get real signal.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-[15px] leading-relaxed"
          style={{ color: 'var(--text-2)' }}
        >
          Where real founders validate early,<br />
          investors discover before the round,<br />
          and builders find their audience.
        </motion.p>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.4 }}
          className="flex items-center gap-5 mt-10"
        >
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.52 + i * 0.07 }}
            >
              <p className="font-bold text-[22px] leading-none" style={{ color: 'var(--text)' }}>{s.value}</p>
              <p className="text-[11px] mt-1" style={{ color: 'var(--text-3)' }}>{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.button
        onClick={onNext}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        whileTap={{ scale: 0.94 }}
        className="w-full flex items-center justify-center font-semibold text-[16px]"
        style={{
          height: 56,
          borderRadius: 999,
          background: 'var(--accent)',
          color: '#fff',
          boxShadow: '0 8px 32px var(--accent-glow)',
        }}
      >
        Get Started →
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75 }}
        className="text-center text-[12px] mt-4"
        style={{ color: 'var(--text-3)' }}
      >
        Free to join. No pitch decks required.
      </motion.p>
    </motion.div>
  )
}

// ── Role ───────────────────────────────────────────────────────────────────

function RoleScreen({ role, setRole, onNext }) {
  return (
    <motion.div
      className="flex flex-col flex-1 px-5 pt-16 pb-28 relative z-10"
      {...slide(1)}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="mb-7"
      >
        <h2 className="font-bold leading-tight" style={{ fontSize: 28, color: 'var(--text)', letterSpacing: '-0.02em' }}>
          Who are you?
        </h2>
        <p className="mt-2 text-[14px]" style={{ color: 'var(--text-2)' }}>
          We'll shape your experience around what you're here to do.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-2 gap-2.5 flex-1 content-start"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: 0.1 } } }}
      >
        {ROLES.map(r => (
          <motion.button
            key={r.id}
            variants={{
              hidden: { opacity: 0, scale: 0.88, y: 16 },
              show:   { opacity: 1, scale: 1, y: 0, transition: { duration: 0.38, ease: [0.16, 1, 0.3, 1] } },
            }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setRole(r.id)}
            className="text-left p-4 rounded-[18px]"
            style={{
              background: role === r.id ? 'var(--accent-dim)' : 'var(--surface)',
              border: `1px solid ${role === r.id ? 'rgba(249,115,22,.4)' : 'var(--border)'}`,
              transition: 'background 0.2s, border-color 0.2s',
            }}
          >
            <span className="text-[26px] block mb-2">{r.emoji}</span>
            <p className="font-semibold text-[14px]" style={{ color: role === r.id ? 'var(--accent)' : 'var(--text)' }}>
              {r.label}
            </p>
            <p className="text-[11px] mt-1 leading-snug" style={{ color: 'var(--text-3)' }}>
              {r.hook}
            </p>
          </motion.button>
        ))}
      </motion.div>

      <motion.button
        onClick={onNext}
        whileTap={{ scale: 0.94 }}
        animate={{
          background: role ? 'var(--accent)' : 'var(--surface-2)',
          color: role ? '#fff' : 'var(--text-3)',
          boxShadow: role ? '0 6px 24px var(--accent-glow)' : 'none',
        }}
        transition={{ duration: 0.2 }}
        className="w-full mt-5 flex items-center justify-center font-semibold text-[15px]"
        style={{ height: 54, borderRadius: 999 }}
      >
        Continue →
      </motion.button>
    </motion.div>
  )
}

// ── Interests ──────────────────────────────────────────────────────────────

function InterestScreen({ picked, toggle, onFinish }) {
  return (
    <motion.div
      className="flex flex-col flex-1 px-5 pt-16 pb-28 relative z-10"
      {...slide(1)}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="mb-7"
      >
        <h2 className="font-bold leading-tight" style={{ fontSize: 28, color: 'var(--text)', letterSpacing: '-0.02em' }}>
          What world do you<br />want to build in?
        </h2>
        <p className="mt-2 text-[14px]" style={{ color: 'var(--text-2)' }}>
          Pick at least one. Your feed becomes yours.
        </p>
      </motion.div>

      <motion.div
        className="flex flex-wrap gap-2.5 flex-1 content-start"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.08 } } }}
      >
        {INTERESTS.map(interest => (
          <motion.button
            key={interest}
            variants={{
              hidden: { opacity: 0, scale: 0.82 },
              show:   { opacity: 1, scale: 1, transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] } },
            }}
            whileTap={{ scale: 0.9 }}
            onClick={() => toggle(interest)}
            className="font-medium text-[13px]"
            style={{
              padding: '10px 18px',
              borderRadius: 999,
              background: picked.includes(interest) ? 'var(--accent-dim)' : 'var(--surface)',
              border: `1px solid ${picked.includes(interest) ? 'rgba(249,115,22,.4)' : 'var(--border)'}`,
              color: picked.includes(interest) ? 'var(--accent)' : 'var(--text-2)',
              transition: 'background 0.2s, border-color 0.2s, color 0.15s',
            }}
          >
            {interest}
          </motion.button>
        ))}
      </motion.div>

      <motion.button
        onClick={onFinish}
        whileTap={{ scale: 0.94 }}
        animate={{
          background: picked.length > 0 ? 'var(--accent)' : 'var(--surface-2)',
          color: picked.length > 0 ? '#fff' : 'var(--text-3)',
          boxShadow: picked.length > 0 ? '0 6px 24px var(--accent-glow)' : 'none',
        }}
        transition={{ duration: 0.2 }}
        className="w-full mt-6 flex items-center justify-center font-semibold text-[15px]"
        style={{ height: 54, borderRadius: 999 }}
      >
        Start Exploring →
      </motion.button>
    </motion.div>
  )
}
