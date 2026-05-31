import { useState } from 'react'
import { Settings } from 'lucide-react'
import { currentUser, projects } from '../data'
import { TabBar, ProjectCard, Avatar } from '../ui'

const TABS = ['Projects', 'Collections', 'Saved', 'About']

const myProjects = projects.filter(p => p.creator.id === currentUser.id)

const savedProjects = projects.filter(p => p.interestScore >= 87)

export default function Profile() {
  const [tab, setTab] = useState('Projects')
  const [following, setFollowing] = useState(false)

  return (
    <div className="flex flex-col h-full">
      {/* Cover + Header */}
      <div className="relative">
        {/* Cover gradient */}
        <div className="h-[120px]" style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #4c1d95 60%, #6d28d9 100%)' }} />

        {/* Settings button */}
        <button className="absolute top-12 right-4 w-9 h-9 rounded-full bg-black/50 flex items-center justify-center backdrop-blur-sm">
          <Settings size={16} color="#F5F5F5" />
        </button>

        {/* Avatar */}
        <div className="absolute left-4 -bottom-6">
          <div className="w-[72px] h-[72px] rounded-full flex items-center justify-center text-[24px] font-bold border-3 border-[#0A0A0A]"
            style={{ background: currentUser.color, color: '#fff', borderWidth: 3, borderColor: '#0A0A0A' }}>
            {currentUser.initials}
          </div>
        </div>
      </div>

      {/* Profile Info */}
      <div className="px-4 pt-10 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-[20px] font-bold text-[#F5F5F5]">{currentUser.name}</h2>
            <p className="text-[#555] text-[13px] mt-0.5">@{currentUser.username} · {currentUser.location}</p>
          </div>
          <button className="border border-[#2A2A2A] rounded-full px-4 py-2 text-[13px] font-medium text-[#F5F5F5] active:bg-[#1A1A1A]">
            Edit Profile
          </button>
        </div>

        <p className="text-[#AAAAAA] text-[13px] mt-2.5 leading-relaxed">{currentUser.bio}</p>

        {/* Status */}
        <div className="flex items-center gap-2 mt-2.5">
          <span className="text-[#22C55E] text-[11px]">●</span>
          <span className="text-[#22C55E] text-[12px] font-medium">{currentUser.status}</span>
          <span className="ml-2 text-[11px] font-semibold bg-[#8B5CF6]/15 text-[#A78BFA] px-2.5 py-0.5 rounded-full border border-[#8B5CF6]/20">
            {currentUser.badge}
          </span>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {currentUser.skills.map(s => (
            <span key={s} className="text-[11px] bg-[#1A1A1A] text-[#737373] px-2.5 py-1 rounded-full border border-[#222]">{s}</span>
          ))}
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-6 mt-4 pt-4 border-t border-[#1A1A1A]">
          <Stat value={currentUser.projectCount} label="Projects" />
          <Stat value={currentUser.followers.toLocaleString()} label="Followers" />
          <Stat value={currentUser.following} label="Following" />
        </div>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      <div className="page-content overflow-y-auto">
        {tab === 'Projects' && (
          <div className="p-4 space-y-4">
            {myProjects.length === 0 ? (
              <EmptyState emoji="🚀" text="You haven't published any projects yet." cta="Launch your first project" />
            ) : (
              myProjects.map(p => <ProjectCard key={p.id} project={p} />)
            )}
          </div>
        )}

        {tab === 'Collections' && (
          <div className="p-4 space-y-3">
            {[
              { name: 'Workspace Gear Worth Building', count: 4, emoji: '🖥️' },
              { name: 'AI Tools Worth Watching', count: 7, emoji: '🤖' },
              { name: 'Sustainable Hardware', count: 3, emoji: '🌱' },
            ].map(col => (
              <div key={col.name} className="bg-[#111] border border-[#1E1E1E] rounded-2xl p-4 flex items-center gap-3 active:bg-[#141414] cursor-pointer">
                <span className="text-2xl">{col.emoji}</span>
                <div>
                  <p className="text-[#F5F5F5] font-medium text-[14px]">{col.name}</p>
                  <p className="text-[#555] text-[12px] mt-0.5">{col.count} projects</p>
                </div>
                <span className="ml-auto text-[#333] text-lg">→</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'Saved' && (
          <div className="p-4 space-y-4">
            {savedProjects.map(p => <ProjectCard key={p.id} project={p} />)}
          </div>
        )}

        {tab === 'About' && (
          <div className="p-4 space-y-4">
            <InfoRow label="Role" value={currentUser.role} />
            <InfoRow label="Location" value={currentUser.location} />
            <InfoRow label="Tools" value={currentUser.tools.join(', ')} />
            <InfoRow label="Skills" value={currentUser.skills.join(', ')} />

            <div className="bg-[#111] border border-[#1E1E1E] rounded-2xl p-4 mt-4">
              <p className="text-[#F5F5F5] font-semibold text-[14px] mb-3">Creator Score</p>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full border-2 border-[#8B5CF6] flex flex-col items-center justify-center">
                  <span className="text-[#8B5CF6] text-[20px] font-bold">82</span>
                </div>
                <div className="flex-1">
                  <p className="text-[#F5F5F5] font-semibold">{currentUser.badge}</p>
                  <p className="text-[#555] text-[12px] mt-0.5">Based on consistency, engagement, and community response</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Stat({ value, label }) {
  return (
    <div className="text-center">
      <p className="text-[#F5F5F5] font-bold text-[17px]">{value}</p>
      <p className="text-[#555] text-[11px] mt-0.5">{label}</p>
    </div>
  )
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-start gap-3 border-b border-[#1A1A1A] pb-3">
      <span className="text-[#555] text-[13px] w-20 flex-shrink-0">{label}</span>
      <span className="text-[#AAAAAA] text-[13px]">{value}</span>
    </div>
  )
}

function EmptyState({ emoji, text, cta }) {
  return (
    <div className="py-12 flex flex-col items-center text-center px-6">
      <span className="text-3xl mb-3">{emoji}</span>
      <p className="text-[#555] text-[14px] leading-relaxed">{text}</p>
      {cta && <button className="mt-4 bg-[#8B5CF6] text-white rounded-full px-5 py-2.5 text-[13px] font-semibold">{cta}</button>}
    </div>
  )
}
