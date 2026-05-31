import { useState } from 'react'
import { projects, launchpadWeeks } from '../data'
import { TabBar, ProjectCard, PageHeader } from '../ui'

const TABS = ['This Week', 'Winners', 'Upcoming', 'Hall of Fame']

export default function Launchpad() {
  const [tab, setTab] = useState('This Week')

  return (
    <div className="flex flex-col h-full">
      <div className="bg-[#0A0A0A] pt-12 px-4 pb-0">
        <div className="flex items-start justify-between mb-1">
          <div>
            <h1 className="text-[22px] font-bold text-[#F5F5F5] tracking-tight">Launchpad</h1>
            <p className="text-[#555] text-[13px] mt-0.5">Best ideas of the week, ranked by you</p>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#22C55E]/15 text-[#4ADE80]">🟢 LIVE</span>
            <p className="text-[#444] text-[11px] mt-1">Ends Friday</p>
          </div>
        </div>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      <div className="page-content overflow-y-auto">
        {tab === 'This Week' && <ThisWeek />}
        {tab === 'Winners' && <Winners />}
        {tab === 'Upcoming' && <Upcoming />}
        {tab === 'Hall of Fame' && <HallOfFame />}
      </div>
    </div>
  )
}

function ThisWeek() {
  const week = launchpadWeeks[0]
  return (
    <div className="p-4 space-y-4">
      {/* Week banner */}
      <div className="rounded-2xl border border-[#8B5CF6]/25 p-4" style={{ background: 'linear-gradient(135deg, #1e1b4b20, #4c1d9525)' }}>
        <p className="text-[#A78BFA] font-semibold text-[13px]">🚀 {week.weekLabel}</p>
        <p className="text-[#555] text-[12px] mt-0.5">4 projects competing · Ranked by engagement</p>
        <div className="flex gap-3 mt-3 text-[12px] text-[#737373]">
          <span>▲ Upvotes</span><span>⬙ Saves</span><span>✦ Comments</span><span>👥 Follows</span>
        </div>
      </div>

      {week.entries.map(entry => {
        const project = projects.find(p => p.id === entry.projectId)
        if (!project) return null
        return (
          <div key={entry.projectId}>
            {entry.rank === 1 && (
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#EAB308] text-sm">🏆</span>
                <span className="text-[#EAB308] text-[12px] font-semibold">Current Leader</span>
                <span className="ml-auto text-[#555] text-[12px]">{entry.score.toLocaleString()} pts</span>
              </div>
            )}
            <ProjectCard project={project} rank={entry.rank} />
          </div>
        )
      })}

      <button className="w-full mt-2 py-4 border border-[#8B5CF6]/30 rounded-2xl text-[#8B5CF6] font-semibold text-[14px] active:bg-[#8B5CF6]/10">
        🚀 Submit Your Project
      </button>
    </div>
  )
}

function Winners() {
  const past = launchpadWeeks.filter(w => w.status === 'completed')
  return (
    <div className="p-4 space-y-5">
      {past.map(week => {
        const winner = projects.find(p => p.id === week.winnerId)
        if (!winner) return null
        return (
          <div key={week.weekId}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[#EAB308]">🏆</span>
              <span className="text-[#F5F5F5] font-semibold text-[14px]">{week.weekLabel}</span>
            </div>
            <div className="relative">
              <ProjectCard project={winner} />
              <div className="absolute top-3 right-3 bg-[#EAB308] text-black text-[11px] font-bold px-2.5 py-1 rounded-full">
                WINNER
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function Upcoming() {
  return (
    <div className="p-4">
      <div className="bg-[#111] border border-[#1E1E1E] rounded-2xl p-5 text-center mb-4">
        <span className="text-3xl block mb-3">📅</span>
        <p className="text-[#F5F5F5] font-semibold text-[15px]">Week 25 opens Monday</p>
        <p className="text-[#555] text-[13px] mt-1.5 leading-relaxed">
          Projects are reviewed and approved over the weekend. Submit early for the best chance of visibility.
        </p>
        <button className="mt-4 bg-[#8B5CF6] text-white rounded-full px-6 py-2.5 text-[14px] font-semibold">
          Submit for Next Week
        </button>
      </div>

      {/* How it works */}
      <div className="bg-[#111] border border-[#1E1E1E] rounded-2xl p-4 space-y-3">
        <p className="text-[#F5F5F5] font-semibold text-[14px]">How Launchpad works</p>
        {[
          { day: 'Mon', label: 'Submissions open' },
          { day: 'Tue–Thu', label: 'Voting & engagement' },
          { day: 'Fri', label: 'Winners announced' },
          { day: 'Weekend', label: 'Featured interviews' },
        ].map(item => (
          <div key={item.day} className="flex items-center gap-3">
            <span className="w-16 text-[11px] font-medium text-[#8B5CF6] flex-shrink-0">{item.day}</span>
            <span className="text-[#737373] text-[13px]">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function HallOfFame() {
  const topProjects = [...projects].sort((a, b) => b.interestScore - a.interestScore).slice(0, 4)
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xl">🌟</span>
        <p className="text-[#737373] text-[13px]">All-time highest-performing projects on NEO</p>
      </div>
      {topProjects.map((p, i) => (
        <div key={p.id} className="relative">
          <ProjectCard project={p} rank={i + 1} />
          {i === 0 && (
            <div className="absolute top-3 right-3 bg-[#EAB308] text-black text-[10px] font-bold px-2 py-0.5 rounded-full">
              ALL TIME #1
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
