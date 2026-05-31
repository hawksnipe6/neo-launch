import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const CATEGORIES = ['Furniture', 'Hardware', 'AI Tools', 'Apps', 'Sustainability', 'Consumer', 'Student Project', 'Open Source']
const STAGES     = ['Idea', 'Concept', 'Prototype', 'Beta', 'Manufacturing']
const GOALS = [
  { id: 'validate-idea',     label: 'Get Feedback & Validation', emoji: '🎯' },
  { id: 'find-collaborators',label: 'Find Collaborators',        emoji: '🤝' },
  { id: 'build-waitlist',    label: 'Build a Waitlist',          emoji: '📋' },
  { id: 'raise-support',     label: 'Open for Support',          emoji: '💰' },
]

const TYPE_OPTIONS = [
  { id: 'project',    emoji: '🚀', title: 'Project',    desc: 'Launch a concept, prototype, or startup idea' },
  { id: 'article',    emoji: '✍️', title: 'Article',    desc: 'Share a case study, build log, or insight' },
  { id: 'collection', emoji: '📁', title: 'Collection', desc: 'Curate projects around a theme' },
]

const STEPS = ['Basics', 'Details', 'Story', 'Media', 'Review']

export default function Create() {
  const navigate  = useNavigate()
  const [type, setType] = useState(null)
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({ title: '', pitch: '', category: '', stage: 'Prototype', goal: '', problem: '', solution: '' })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const canNext = [
    form.title && form.pitch && form.category,
    form.stage && form.goal,
    form.problem && form.solution,
    true,
    true,
  ][step]

  return (
    <div className="min-h-svh flex flex-col" style={{ background: 'var(--bg)' }}>
      <AnimatePresence mode="wait">
        {!type ? (
          <TypeSelector key="type" onSelect={setType} onBack={() => navigate(-1)} />
        ) : type !== 'project' ? (
          <ComingSoon key="coming" type={type} onBack={() => setType(null)} />
        ) : (
          <ProjectForm
            key="form"
            step={step}
            steps={STEPS}
            form={form}
            set={set}
            canNext={!!canNext}
            onBack={() => step === 0 ? setType(null) : setStep(s => s - 1)}
            onClose={() => navigate(-1)}
            onNext={() => step === STEPS.length - 1 ? navigate('/explore') : setStep(s => s + 1)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Type Selector ──────────────────────────────────────────────────────────

function TypeSelector({ onSelect, onBack }) {
  return (
    <motion.div
      className="flex flex-col flex-1 px-5 pt-14 pb-8"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
    >
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-bold text-[22px]" style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}>Create</h1>
        <motion.button
          whileTap={{ scale: 0.84 }}
          onClick={onBack}
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
        >
          <X size={17} style={{ color: 'var(--text-2)' }} />
        </motion.button>
      </div>

      <p className="text-[14px] mb-5" style={{ color: 'var(--text-2)' }}>What do you want to publish?</p>

      <div className="space-y-3">
        {TYPE_OPTIONS.map((opt, i) => (
          <motion.button
            key={opt.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(opt.id)}
            className="w-full text-left p-4 rounded-[18px] flex items-center gap-4"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <span className="text-[30px]">{opt.emoji}</span>
            <div className="flex-1">
              <p className="font-semibold text-[15px]" style={{ color: 'var(--text)' }}>{opt.title}</p>
              <p className="text-[13px] mt-0.5" style={{ color: 'var(--text-3)' }}>{opt.desc}</p>
            </div>
            <span className="text-[18px]" style={{ color: 'var(--text-3)' }}>→</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}

// ── Coming Soon ────────────────────────────────────────────────────────────

function ComingSoon({ type, onBack }) {
  return (
    <motion.div
      className="flex flex-col flex-1 px-5 pt-14"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex items-center gap-3 mb-8">
        <motion.button whileTap={{ scale: 0.84 }} onClick={onBack}
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <span style={{ color: 'var(--text)', fontSize: 16 }}>←</span>
        </motion.button>
        <h1 className="font-bold text-[18px] capitalize" style={{ color: 'var(--text)' }}>{type}</h1>
      </div>
      <div className="py-16 text-center">
        <span className="text-[44px]">{type === 'article' ? '✍️' : '📁'}</span>
        <p className="font-semibold text-[16px] mt-4" style={{ color: 'var(--text)' }}>
          {type === 'article' ? 'Article editor' : 'Collection builder'}
        </p>
        <p className="text-[13px] mt-2" style={{ color: 'var(--text-3)' }}>Coming in the next release</p>
      </div>
    </motion.div>
  )
}

// ── Project Form ───────────────────────────────────────────────────────────

function ProjectForm({ step, steps, form, set, canNext, onBack, onClose, onNext }) {
  return (
    <motion.div
      className="flex flex-col min-h-svh"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.28 }}
    >
      {/* Header */}
      <div className="px-5 pt-14 pb-4">
        <div className="flex items-center justify-between mb-4">
          <motion.button
            whileTap={{ scale: 0.84 }}
            onClick={onBack}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <span style={{ color: 'var(--text)', fontSize: 16 }}>←</span>
          </motion.button>
          <span className="text-[13px]" style={{ color: 'var(--text-3)' }}>
            {step + 1} of {steps.length}
          </span>
          <motion.button
            whileTap={{ scale: 0.84 }}
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <X size={16} style={{ color: 'var(--text-3)' }} />
          </motion.button>
        </div>

        {/* Progress */}
        <div className="flex gap-1.5 mb-5">
          {steps.map((_, i) => (
            <motion.div
              key={i}
              animate={{
                flex: i === step ? 2 : 1,
                background: i <= step ? 'var(--accent)' : 'var(--border-hi)',
              }}
              transition={{ duration: 0.25 }}
              style={{ height: 3, borderRadius: 99 }}
            />
          ))}
        </div>

        <h2 className="font-bold text-[20px]" style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}>
          {steps[step]}
        </h2>
      </div>

      {/* Form steps */}
      <div className="flex-1 px-5 pb-8 overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.22 }}
            className="space-y-5"
          >
            {step === 0 && (
              <>
                <Field label="Project Title" required>
                  <input value={form.title} onChange={e => set('title', e.target.value)}
                    placeholder="e.g. NeoDesk Pro"
                    className="w-full text-[14px] outline-none"
                    style={inputStyle} />
                </Field>
                <Field label="One-line Pitch" required>
                  <input value={form.pitch} onChange={e => set('pitch', e.target.value)}
                    placeholder="Describe your idea in one sentence"
                    className="w-full text-[14px] outline-none"
                    style={inputStyle} />
                </Field>
                <Field label="Category" required>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map(c => (
                      <Chip key={c} label={c} active={form.category === c} onClick={() => set('category', c)} />
                    ))}
                  </div>
                </Field>
              </>
            )}
            {step === 1 && (
              <>
                <Field label="Current Stage" required>
                  <div className="flex flex-wrap gap-2">
                    {STAGES.map(s => (
                      <Chip key={s} label={s} active={form.stage === s} onClick={() => set('stage', s)} />
                    ))}
                  </div>
                </Field>
                <Field label="Primary Goal" required>
                  <div className="space-y-2">
                    {GOALS.map(g => (
                      <motion.button
                        key={g.id}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => set('goal', g.id)}
                        className="w-full text-left rounded-[14px] p-3.5 flex items-center gap-3"
                        style={{
                          background: form.goal === g.id ? 'var(--accent-dim)' : 'var(--surface)',
                          border: `1px solid ${form.goal === g.id ? 'rgba(249,115,22,.35)' : 'var(--border)'}`,
                          transition: 'all 0.18s',
                        }}
                      >
                        <span className="text-[20px]">{g.emoji}</span>
                        <span className="font-medium text-[13px]" style={{ color: form.goal === g.id ? 'var(--accent)' : 'var(--text-2)' }}>
                          {g.label}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </Field>
              </>
            )}
            {step === 2 && (
              <>
                <Field label="The Problem" required>
                  <textarea value={form.problem} onChange={e => set('problem', e.target.value)}
                    placeholder="What problem does your idea solve? Who faces it?"
                    rows={4} className="w-full text-[14px] outline-none resize-none"
                    style={inputStyle} />
                </Field>
                <Field label="The Solution" required>
                  <textarea value={form.solution} onChange={e => set('solution', e.target.value)}
                    placeholder="How does your idea solve it? What makes it different?"
                    rows={4} className="w-full text-[14px] outline-none resize-none"
                    style={inputStyle} />
                </Field>
              </>
            )}
            {step === 3 && (
              <div className="space-y-3">
                <p className="text-[13px]" style={{ color: 'var(--text-3)' }}>
                  Upload images, renders, or videos that best represent your project.
                </p>
                {['Cover Image', 'Process Photos', 'Demo Video'].map((label, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex flex-col items-center gap-2 text-center py-6 rounded-[16px] cursor-pointer"
                    style={{ border: `2px dashed var(--border-hi)`, background: 'var(--surface)' }}
                  >
                    <span className="text-[26px]">📎</span>
                    <p className="font-medium text-[14px]" style={{ color: 'var(--text)' }}>{label}</p>
                    <p className="text-[12px]" style={{ color: 'var(--text-3)' }}>JPG, PNG, MP4</p>
                  </motion.div>
                ))}
              </div>
            )}
            {step === 4 && (
              <div className="space-y-4">
                <div className="p-4 rounded-[18px] space-y-3" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                  <p className="font-semibold text-[15px]" style={{ color: 'var(--text)' }}>Review</p>
                  {[
                    ['Title', form.title || '—'],
                    ['Pitch', form.pitch || '—'],
                    ['Category', form.category || '—'],
                    ['Stage', form.stage],
                    ['Goal', GOALS.find(g => g.id === form.goal)?.label || '—'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-start gap-3 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
                      <span className="text-[13px] w-20 flex-shrink-0" style={{ color: 'var(--text-3)' }}>{k}</span>
                      <span className="text-[13px]" style={{ color: 'var(--text)' }}>{v}</span>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-[18px]" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                  <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-3)' }}>
                    Your project will appear in{' '}
                    <span style={{ color: 'var(--accent)' }}>New Launches</span> immediately after publishing. You can edit at any time.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* CTA */}
      <div className="px-5 pb-10 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={onNext}
          animate={{
            background: canNext ? 'var(--accent)' : 'var(--surface-2)',
            color: canNext ? '#fff' : 'var(--text-3)',
            boxShadow: canNext ? '0 6px 24px var(--accent-glow)' : 'none',
          }}
          transition={{ duration: 0.2 }}
          className="w-full font-semibold text-[15px]"
          style={{ height: 54, borderRadius: 999 }}
        >
          {step === STEPS.length - 1 ? '🚀 Publish Project' : 'Continue →'}
        </motion.button>
      </div>
    </motion.div>
  )
}

// ── Chip ───────────────────────────────────────────────────────────────────

function Chip({ label, active, onClick }) {
  return (
    <motion.button
      whileTap={{ scale: 0.88 }}
      onClick={onClick}
      className="text-[13px] font-medium"
      style={{
        padding: '8px 16px',
        borderRadius: 999,
        background: active ? 'var(--accent-dim)' : 'var(--surface)',
        border: `1px solid ${active ? 'rgba(249,115,22,.35)' : 'var(--border)'}`,
        color: active ? 'var(--accent)' : 'var(--text-3)',
        transition: 'all 0.18s',
      }}
    >
      {label}
    </motion.button>
  )
}

// ── Field ──────────────────────────────────────────────────────────────────

function Field({ label, required, children }) {
  return (
    <div>
      <label className="block text-[12px] font-medium mb-2" style={{ color: 'var(--text-3)' }}>
        {label}{required && <span style={{ color: 'var(--accent)', marginLeft: 3 }}>*</span>}
      </label>
      {children}
    </div>
  )
}

const inputStyle = {
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: 14,
  padding: '12px 16px',
  color: 'var(--text)',
  width: '100%',
}
