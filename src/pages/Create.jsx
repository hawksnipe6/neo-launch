import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'

const CATEGORIES = ['Furniture', 'Hardware', 'AI Tools', 'Apps', 'Sustainability', 'Consumer', 'Student Project', 'Open Source']
const STAGES = ['Idea', 'Concept', 'Prototype', 'Beta', 'Manufacturing']
const GOALS = [
  { id: 'validate-idea',      label: 'Get Feedback & Validation', emoji: '🎯' },
  { id: 'find-collaborators', label: 'Find Collaborators',         emoji: '🤝' },
  { id: 'build-waitlist',     label: 'Build a Waitlist',           emoji: '📋' },
  { id: 'raise-support',      label: 'Open for Support',           emoji: '💰' },
]

export default function Create() {
  const navigate = useNavigate()
  const [type, setType] = useState(null)
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    title: '', pitch: '', category: '', stage: 'Prototype', goal: '', problem: '', solution: '',
  })

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  if (!type) {
    return (
      <div className="min-h-svh bg-[#0A0A0A] px-5 pt-14 pb-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-[22px] font-bold text-[#F5F5F5]">Create</h1>
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full bg-[#1A1A1A] flex items-center justify-center">
            <X size={18} color="#F5F5F5" />
          </button>
        </div>

        <p className="text-[#737373] text-[14px] mb-6">What do you want to publish?</p>

        <div className="space-y-3">
          {[
            { id: 'project',    emoji: '🚀', title: 'Project',    desc: 'Launch a concept, prototype, or startup idea' },
            { id: 'article',    emoji: '✍️', title: 'Article',    desc: 'Share a case study, build log, or insight' },
            { id: 'collection', emoji: '📁', title: 'Collection', desc: 'Curate projects around a theme' },
          ].map(opt => (
            <button
              key={opt.id}
              onClick={() => setType(opt.id)}
              className="w-full text-left bg-[#111] border border-[#1E1E1E] rounded-2xl p-4 flex items-center gap-4 active:scale-[0.98] transition-transform"
            >
              <span className="text-3xl">{opt.emoji}</span>
              <div>
                <p className="font-semibold text-[#F5F5F5] text-[15px]">{opt.title}</p>
                <p className="text-[#555] text-[13px] mt-0.5">{opt.desc}</p>
              </div>
              <span className="ml-auto text-[#333] text-lg">→</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (type !== 'project') {
    return (
      <div className="min-h-svh bg-[#0A0A0A] px-5 pt-14 pb-8">
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => setType(null)} className="w-9 h-9 rounded-full bg-[#1A1A1A] flex items-center justify-center">
            <span className="text-[#F5F5F5] text-lg">←</span>
          </button>
          <h1 className="text-[18px] font-bold text-[#F5F5F5] capitalize">{type}</h1>
        </div>
        <div className="py-16 text-center">
          <span className="text-4xl">{type === 'article' ? '✍️' : '📁'}</span>
          <p className="text-[#F5F5F5] font-semibold text-[16px] mt-4">{type === 'article' ? 'Article editor' : 'Collection builder'}</p>
          <p className="text-[#555] text-[13px] mt-2">Coming soon in the next release</p>
        </div>
      </div>
    )
  }

  const steps = [
    { title: 'The Basics',   fields: ['title', 'pitch', 'category'] },
    { title: 'The Details',  fields: ['stage', 'goal'] },
    { title: 'The Story',    fields: ['problem', 'solution'] },
    { title: 'Media',        fields: ['media'] },
    { title: 'Review',       fields: [] },
  ]

  const current = steps[step]
  const isLast = step === steps.length - 1
  const canNext = step === 0
    ? form.title && form.pitch && form.category
    : step === 1 ? form.stage && form.goal
    : step === 2 ? form.problem && form.solution
    : true

  return (
    <div className="min-h-svh bg-[#0A0A0A] flex flex-col">
      {/* Header */}
      <div className="px-5 pt-14 pb-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => step === 0 ? setType(null) : setStep(s => s - 1)}
            className="w-9 h-9 rounded-full bg-[#1A1A1A] flex items-center justify-center">
            <span className="text-[#F5F5F5] text-lg">←</span>
          </button>
          <span className="text-[#555] text-[13px]">{step + 1} of {steps.length}</span>
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full bg-[#1A1A1A] flex items-center justify-center">
            <X size={16} color="#737373" />
          </button>
        </div>

        {/* Progress */}
        <div className="flex gap-1.5 mb-5">
          {steps.map((_, i) => (
            <div key={i} className={`flex-1 h-1 rounded-full transition-all ${i <= step ? 'bg-[#8B5CF6]' : 'bg-[#1E1E1E]'}`} />
          ))}
        </div>

        <h2 className="text-[20px] font-bold text-[#F5F5F5]">{current.title}</h2>
      </div>

      {/* Form Content */}
      <div className="flex-1 px-5 pb-8 overflow-y-auto space-y-4">
        {step === 0 && (
          <>
            <Field label="Project Title" required>
              <input value={form.title} onChange={e => set('title', e.target.value)}
                placeholder="e.g. NeoDesk Pro"
                className="w-full bg-[#111] border border-[#1E1E1E] rounded-xl px-4 py-3 text-[14px] text-[#F5F5F5] placeholder-[#444] outline-none focus:border-[#8B5CF6]/50" />
            </Field>
            <Field label="One-line Pitch" required>
              <input value={form.pitch} onChange={e => set('pitch', e.target.value)}
                placeholder="Describe your idea in one sentence"
                className="w-full bg-[#111] border border-[#1E1E1E] rounded-xl px-4 py-3 text-[14px] text-[#F5F5F5] placeholder-[#444] outline-none focus:border-[#8B5CF6]/50" />
            </Field>
            <Field label="Category" required>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map(c => (
                  <button key={c} onClick={() => set('category', c)}
                    className={`text-[13px] px-3 py-1.5 rounded-full border transition-all ${
                      form.category === c ? 'border-[#8B5CF6] bg-[#8B5CF6]/15 text-[#A78BFA]' : 'border-[#222] text-[#555]'
                    }`}>
                    {c}
                  </button>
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
                  <button key={s} onClick={() => set('stage', s)}
                    className={`text-[13px] px-3 py-1.5 rounded-full border transition-all ${
                      form.stage === s ? 'border-[#8B5CF6] bg-[#8B5CF6]/15 text-[#A78BFA]' : 'border-[#222] text-[#555]'
                    }`}>
                    {s}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Primary Goal" required>
              <div className="space-y-2">
                {GOALS.map(g => (
                  <button key={g.id} onClick={() => set('goal', g.id)}
                    className={`w-full text-left rounded-xl p-3 border flex items-center gap-3 transition-all ${
                      form.goal === g.id ? 'border-[#8B5CF6] bg-[#8B5CF6]/10' : 'border-[#1E1E1E] bg-[#111]'
                    }`}>
                    <span className="text-xl">{g.emoji}</span>
                    <span className={`text-[13px] font-medium ${form.goal === g.id ? 'text-[#A78BFA]' : 'text-[#737373]'}`}>{g.label}</span>
                  </button>
                ))}
              </div>
            </Field>
          </>
        )}

        {step === 2 && (
          <>
            <Field label="The Problem" required>
              <textarea value={form.problem} onChange={e => set('problem', e.target.value)}
                placeholder="What problem does your idea solve? Who faces it and why does it matter?"
                rows={4}
                className="w-full bg-[#111] border border-[#1E1E1E] rounded-xl px-4 py-3 text-[14px] text-[#F5F5F5] placeholder-[#444] outline-none focus:border-[#8B5CF6]/50 resize-none" />
            </Field>
            <Field label="The Solution" required>
              <textarea value={form.solution} onChange={e => set('solution', e.target.value)}
                placeholder="How does your idea solve it? What makes it different?"
                rows={4}
                className="w-full bg-[#111] border border-[#1E1E1E] rounded-xl px-4 py-3 text-[14px] text-[#F5F5F5] placeholder-[#444] outline-none focus:border-[#8B5CF6]/50 resize-none" />
            </Field>
          </>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <p className="text-[#737373] text-[13px]">Upload images, renders, or videos that best represent your project.</p>
            {['Cover Image', 'Process Photos', 'Demo Video'].map(label => (
              <div key={label} className="border-2 border-dashed border-[#222] rounded-2xl p-6 flex flex-col items-center gap-2 text-center">
                <span className="text-2xl">📎</span>
                <p className="text-[#F5F5F5] text-[14px] font-medium">{label}</p>
                <p className="text-[#444] text-[12px]">Tap to upload · JPG, PNG, MP4</p>
              </div>
            ))}
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <div className="bg-[#111] border border-[#1E1E1E] rounded-2xl p-4 space-y-3">
              <p className="text-[#F5F5F5] font-semibold text-[15px]">Review Your Project</p>
              {[
                ['Title', form.title || '—'],
                ['Pitch', form.pitch || '—'],
                ['Category', form.category || '—'],
                ['Stage', form.stage],
                ['Goal', GOALS.find(g => g.id === form.goal)?.label || '—'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-start gap-3 border-t border-[#1A1A1A] pt-3">
                  <span className="text-[#555] text-[13px] w-20 flex-shrink-0">{k}</span>
                  <span className="text-[#F5F5F5] text-[13px]">{v}</span>
                </div>
              ))}
            </div>
            <div className="bg-[#111] border border-[#1E1E1E] rounded-2xl p-4">
              <p className="text-[#737373] text-[13px] leading-relaxed">
                Your project will appear in <span className="text-[#A78BFA]">New Launches</span> and your profile immediately after publishing. You can edit it at any time.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="px-5 pb-8 pt-3 border-t border-[#1A1A1A]">
        <button
          onClick={() => isLast ? navigate('/explore') : setStep(s => s + 1)}
          className={`w-full py-4 rounded-2xl font-semibold text-[15px] transition-all ${
            canNext ? 'bg-[#8B5CF6] text-white' : 'bg-[#1A1A1A] text-[#444]'
          }`}
        >
          {isLast ? '🚀 Publish Project' : 'Continue →'}
        </button>
      </div>
    </div>
  )
}

function Field({ label, required, children }) {
  return (
    <div>
      <label className="text-[#737373] text-[12px] font-medium mb-2 block">
        {label}{required && <span className="text-[#8B5CF6] ml-1">*</span>}
      </label>
      {children}
    </div>
  )
}
