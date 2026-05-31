import { useState } from 'react'
import { Search } from 'lucide-react'
import { creators } from '../data'
import { TabBar, CreatorCard, PageHeader } from '../ui'

const TABS = ['Creators', 'Collaborators', 'Investors', 'Mentors']

const typeMap = {
  Creators:      c => c.type.includes('creator'),
  Collaborators: c => c.type.includes('collaborator'),
  Investors:     c => c.type.includes('investor'),
  Mentors:       c => c.type.includes('mentor'),
}

export default function Network() {
  const [tab, setTab] = useState('Creators')
  const [query, setQuery] = useState('')

  const filter = typeMap[tab] || (() => true)
  const list = creators.filter(filter).filter(c =>
    !query || c.name.toLowerCase().includes(query.toLowerCase()) || c.role.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-[#0A0A0A] pt-12 px-4 pb-3">
        <h1 className="text-[22px] font-bold text-[#F5F5F5] tracking-tight">Network</h1>
        <p className="text-[#555] text-[13px] mt-0.5 mb-3">Find people building things worth building</p>

        <div className="flex items-center gap-2 bg-[#111] border border-[#1E1E1E] rounded-xl px-3 py-2.5">
          <Search size={15} color="#555" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search people..."
            className="flex-1 bg-transparent text-[14px] text-[#F5F5F5] placeholder-[#444] outline-none"
          />
        </div>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      <div className="page-content overflow-y-auto">
        {tab === 'Collaborators' && (
          <div className="px-4 pt-3">
            <div className="rounded-2xl border border-[#8B5CF6]/25 p-3.5 mb-4" style={{ background: 'linear-gradient(135deg, #1e1b4b20, #4c1d9525)' }}>
              <p className="text-[#A78BFA] font-semibold text-[13px]">🤝 Open Roles Available</p>
              <p className="text-[#555] text-[12px] mt-0.5">
                12 active projects are looking for collaborators this week
              </p>
            </div>
          </div>
        )}

        {tab === 'Investors' && (
          <div className="px-4 pt-3">
            <div className="rounded-2xl border border-[#F97316]/25 p-3.5 mb-4" style={{ background: 'linear-gradient(135deg, #43140720, #9a341220)' }}>
              <p className="text-[#FB923C] font-semibold text-[13px]">📈 Investor Signals This Week</p>
              <p className="text-[#555] text-[12px] mt-0.5">
                3 investors are actively browsing hardware projects right now
              </p>
            </div>
          </div>
        )}

        <div className="p-4 pt-2 space-y-3">
          {list.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-3xl mb-2">🔍</p>
              <p className="text-[#555] text-[14px]">No results found</p>
            </div>
          ) : (
            list.map(c => <CreatorCard key={c.id} creator={c} />)
          )}
        </div>
      </div>
    </div>
  )
}
