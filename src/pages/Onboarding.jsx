import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const roles = [
  { id: 'designer', label: 'Designer', icon: '✏️', desc: 'Product, UI/UX, Industrial' },
  { id: 'maker',    label: 'Maker',    icon: '🔧', desc: 'Hardware, DIY, Robotics' },
  { id: 'founder',  label: 'Founder',  icon: '🚀', desc: 'Startups, SaaS, Ventures' },
  { id: 'creative', label: 'Creative', icon: '🎨', desc: 'Art, Motion, Branding' },
  { id: 'investor', label: 'Investor', icon: '📈', desc: 'Angel, VC, Scout' },
  { id: 'explorer', label: 'Explorer', icon: '👀', desc: 'Discover & support ideas' },
]

const interests = [
  'Product Design', 'Hardware', 'AI Tools', 'Furniture',
  'Apps & SaaS', 'Sustainability', 'Student Projects', 'Open Source', 'Consumer Goods',
]

export default function Onboarding({ onComplete }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [role, setRole] = useState(null)
  const [selected, setSelected] = useState([])

  function toggleInterest(i) {
    setSelected(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i])
  }

  function finish() {
    onComplete()
    navigate('/explore', { replace: true })
  }

  if (step === 1) {
    return (
      <div className="min-h-svh bg-[#0A0A0A] flex flex-col px-5 pt-16 pb-8">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 rounded-lg bg-[#8B5CF6] flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">NEO</span>
        </div>

        <h1 className="text-[28px] font-bold text-[#F5F5F5] leading-tight">
          What best<br />describes you?
        </h1>
        <p className="text-[#555] text-[14px] mt-2 mb-8">We'll tailor your experience to match.</p>

        <div className="grid grid-cols-2 gap-3 flex-1">
          {roles.map(r => (
            <button
              key={r.id}
              onClick={() => setRole(r.id)}
              className={`rounded-2xl p-4 text-left border transition-all active:scale-[0.97] ${
                role === r.id
                  ? 'border-[#8B5CF6] bg-[#8B5CF6]/10'
                  : 'border-[#1E1E1E] bg-[#111]'
              }`}
            >
              <span className="text-2xl">{r.icon}</span>
              <p className={`font-semibold mt-2 text-[14px] ${role === r.id ? 'text-[#A78BFA]' : 'text-[#F5F5F5]'}`}>{r.label}</p>
              <p className="text-[#555] text-[11px] mt-0.5">{r.desc}</p>
            </button>
          ))}
        </div>

        <button
          onClick={() => role && setStep(2)}
          className={`mt-6 w-full py-4 rounded-2xl font-semibold text-[15px] transition-all ${
            role ? 'bg-[#8B5CF6] text-white' : 'bg-[#1A1A1A] text-[#444]'
          }`}
        >
          Continue
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-svh bg-[#0A0A0A] flex flex-col px-5 pt-16 pb-8">
      {/* Back */}
      <button onClick={() => setStep(1)} className="w-9 h-9 rounded-full bg-[#1A1A1A] flex items-center justify-center mb-8">
        <span className="text-[#F5F5F5] text-lg">←</span>
      </button>

      <h1 className="text-[28px] font-bold text-[#F5F5F5] leading-tight">What are you into?</h1>
      <p className="text-[#555] text-[14px] mt-2 mb-8">Pick at least one to personalise your feed.</p>

      <div className="flex flex-wrap gap-2.5 flex-1">
        {interests.map(interest => (
          <button
            key={interest}
            onClick={() => toggleInterest(interest)}
            className={`rounded-full px-4 py-2 text-[13px] font-medium border transition-all active:scale-95 ${
              selected.includes(interest)
                ? 'border-[#8B5CF6] bg-[#8B5CF6]/15 text-[#A78BFA]'
                : 'border-[#1E1E1E] bg-[#111] text-[#737373]'
            }`}
          >
            {interest}
          </button>
        ))}
      </div>

      <button
        onClick={() => selected.length > 0 && finish()}
        className={`mt-8 w-full py-4 rounded-2xl font-semibold text-[15px] transition-all ${
          selected.length > 0 ? 'bg-[#8B5CF6] text-white' : 'bg-[#1A1A1A] text-[#444]'
        }`}
      >
        Start Exploring →
      </button>
    </div>
  )
}
