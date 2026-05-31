import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Bell } from 'lucide-react'
import { projects } from '../data'
import { TabBar, ProjectCard } from '../ui'

const TABS = ['For You', 'Trending', 'New', 'Categories']

const CATEGORIES = [
  { label: 'Hardware', emoji: '🔧', count: 24 },
  { label: 'AI Tools', emoji: '🤖', count: 31 },
  { label: 'Furniture', emoji: '🪑', count: 18 },
  { label: 'Apps', emoji: '📱', count: 42 },
  { label: 'Sustainability', emoji: '🌱', count: 15 },
  { label: 'Consumer', emoji: '🛍️', count: 27 },
  { label: 'Student', emoji: '🎓', count: 12 },
  { label: 'Open Source', emoji: '⚙️', count: 9 },
]

function sortProjects(tab) {
  const p = [...projects]
  if (tab === 'Trending') return p.sort((a, b) => b.stats.upvotes - a.stats.upvotes)
  if (tab === 'New') return p.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
  return p.sort((a, b) => b.interestScore - a.interestScore)
}

export default function Explore() {
  const [tab, setTab] = useState('For You')
  const [filterCat, setFilterCat] = useState(null)
  const navigate = useNavigate()

  const list = sortProjects(tab).filter(p => !filterCat || p.category === filterCat)

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-[#0A0A0A] pt-12 px-4 pb-2">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#8B5CF6] flex items-center justify-center">
              <span className="text-white font-bold text-xs">N</span>
            </div>
            <span className="text-white font-bold text-[17px] tracking-tight">NEO</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 rounded-full bg-[#111] flex items-center justify-center border border-[#1E1E1E]">
              <Search size={16} color="#737373" />
            </button>
            <button className="w-9 h-9 rounded-full bg-[#111] flex items-center justify-center border border-[#1E1E1E] relative">
              <Bell size={16} color="#737373" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#8B5CF6] rounded-full" />
            </button>
          </div>
        </div>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={t => { setTab(t); setFilterCat(null) }} />

      <div className="page-content overflow-y-auto">
        {tab === 'Categories' ? (
          <div className="p-4 grid grid-cols-2 gap-3">
            {CATEGORIES.map(c => (
              <button
                key={c.label}
                onClick={() => { setTab('For You'); setFilterCat(c.label) }}
                className="bg-[#111] border border-[#1E1E1E] rounded-2xl p-4 text-left active:scale-95 transition-transform"
              >
                <span className="text-2xl">{c.emoji}</span>
                <p className="font-semibold text-[#F5F5F5] text-[14px] mt-2">{c.label}</p>
                <p className="text-[#555] text-[12px] mt-0.5">{c.count} projects</p>
              </button>
            ))}
          </div>
        ) : (
          <div className="p-4 space-y-4">
            {filterCat && (
              <div className="flex items-center gap-2">
                <span className="text-[13px] text-[#737373]">Showing:</span>
                <span className="text-[13px] font-medium text-[#8B5CF6] bg-[#8B5CF6]/10 px-3 py-1 rounded-full border border-[#8B5CF6]/20">
                  {filterCat}
                </span>
                <button onClick={() => setFilterCat(null)} className="text-[13px] text-[#555] ml-auto">Clear</button>
              </div>
            )}

            {/* Launchpad promo strip */}
            {tab === 'For You' && !filterCat && (
              <button
                onClick={() => navigate('/launchpad')}
                className="w-full rounded-2xl p-4 flex items-center gap-3 border border-[#8B5CF6]/30 bg-[#8B5CF6]/8 active:scale-[0.98] transition-transform"
                style={{ background: 'linear-gradient(135deg, #1e1b4b20, #4c1d9520)' }}
              >
                <span className="text-2xl">🚀</span>
                <div className="text-left">
                  <p className="text-[#A78BFA] font-semibold text-[13px]">Launchpad · Week 24 is live</p>
                  <p className="text-[#555] text-[12px] mt-0.5">4 projects competing · Ends Friday</p>
                </div>
                <span className="ml-auto text-[#8B5CF6] text-lg">→</span>
              </button>
            )}

            {list.map(p => <ProjectCard key={p.id} project={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}
