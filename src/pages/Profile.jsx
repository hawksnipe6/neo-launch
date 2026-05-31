import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Settings, Sun, Moon } from 'lucide-react'
import { currentUser, projects } from '../data'
import { TabBar, ProjectCard, Avatar, listContainer, listItem, pageVariants } from '../ui'
import { useTheme } from '../theme'

const TABS = ['Projects', 'Collections', 'Saved', 'About']

const myProjects  = projects.filter(p => p.creator.id === currentUser.id)
const savedProjs  = projects.filter(p => p.interestScore >= 87)

const COLLECTIONS = [
  { name: 'Workspace Gear Worth Building', count: 4, emoji: '🖥️' },
  { name: 'AI Tools Worth Watching',        count: 7, emoji: '🤖' },
  { name: 'Sustainable Hardware',           count: 3, emoji: '🌱' },
]

export default function Profile() {
  const [tab, setTab] = useState('Projects')
  const [showPrefs, setShowPrefs] = useState(false)
  const { theme, toggle, isDark } = useTheme()

  return (
    <motion.div
      className="flex flex-col h-full"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Cover */}
      <div className="relative flex-shrink-0">
        <div
          className="h-[110px]"
          style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #F97316 60%, #ea580c 100%)' }}
        />

        {/* Settings button */}
        <motion.button
          whileTap={{ scale: 0.84 }}
          onClick={() => setShowPrefs(true)}
          className="absolute top-12 right-4 w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,.45)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.12)' }}
        >
          <motion.div
            animate={showPrefs ? { rotate: 90 } : { rotate: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Settings size={17} color="#F5F5F5" />
          </motion.div>
        </motion.button>

        {/* Avatar */}
        <div
          className="absolute -bottom-7 left-4 rounded-full"
          style={{ padding: 3, background: 'var(--bg)' }}
        >
          <div
            className="w-[68px] h-[68px] rounded-full flex items-center justify-center font-bold text-[22px]"
            style={{ background: currentUser.color, color: '#fff' }}
          >
            {currentUser.initials}
          </div>
        </div>
      </div>

      {/* Profile info */}
      <div className="px-4 pt-10 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="font-bold text-[20px]" style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}>
              {currentUser.name}
            </h2>
            <p className="text-[13px] mt-0.5" style={{ color: 'var(--text-3)' }}>
              @{currentUser.username} · {currentUser.location}
            </p>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="font-medium text-[13px]"
            style={{
              padding: '8px 16px', borderRadius: 999,
              border: '1px solid var(--border-hi)',
              color: 'var(--text)',
            }}
          >
            Edit Profile
          </motion.button>
        </div>

        <p className="text-[13px] mt-2.5 leading-relaxed" style={{ color: 'var(--text-2)' }}>
          {currentUser.bio}
        </p>

        {/* Status + badge */}
        <div className="flex items-center gap-2 mt-2.5 flex-wrap">
          <span className="text-[12px] font-medium" style={{ color: 'var(--green)' }}>
            ● {currentUser.status}
          </span>
          <span
            className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
            style={{ background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid rgba(249,115,22,.2)' }}
          >
            {currentUser.badge}
          </span>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {currentUser.skills.map(s => (
            <span
              key={s}
              className="text-[11px] font-medium"
              style={{ background: 'var(--surface-2)', color: 'var(--text-3)', borderRadius: 999, padding: '4px 10px', border: '1px solid var(--border)' }}
            >
              {s}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-6 mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
          <Stat value={currentUser.projectCount} label="Projects" />
          <Stat value={currentUser.followers.toLocaleString()} label="Followers" />
          <Stat value={currentUser.following} label="Following" />
        </div>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      <div className="page-scroll overflow-y-auto">
        <AnimatePresence mode="wait">
          {tab === 'Projects' && (
            <motion.div key="p" className="p-4 space-y-4" variants={listContainer} initial="hidden" animate="show">
              {myProjects.length === 0
                ? <EmptyState emoji="🚀" text="No projects yet." cta="Launch your first project" />
                : myProjects.map(p => <ProjectCard key={p.id} project={p} />)}
            </motion.div>
          )}
          {tab === 'Collections' && (
            <motion.div key="c" className="p-4 space-y-3" variants={listContainer} initial="hidden" animate="show">
              {COLLECTIONS.map(col => (
                <motion.div
                  key={col.name}
                  variants={listItem}
                  whileTap={{ scale: 0.97 }}
                  className="p-4 rounded-[18px] flex items-center gap-3 cursor-pointer"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                >
                  <span className="text-[26px]">{col.emoji}</span>
                  <div>
                    <p className="font-medium text-[14px]" style={{ color: 'var(--text)' }}>{col.name}</p>
                    <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-3)' }}>{col.count} projects</p>
                  </div>
                  <span className="ml-auto text-[16px]" style={{ color: 'var(--text-3)' }}>→</span>
                </motion.div>
              ))}
            </motion.div>
          )}
          {tab === 'Saved' && (
            <motion.div key="s" className="p-4 space-y-4" variants={listContainer} initial="hidden" animate="show">
              {savedProjs.map(p => <ProjectCard key={p.id} project={p} />)}
            </motion.div>
          )}
          {tab === 'About' && (
            <motion.div key="a" className="p-4 space-y-4" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              {[
                ['Role', currentUser.role],
                ['Location', currentUser.location],
                ['Tools', currentUser.tools.join(', ')],
                ['Skills', currentUser.skills.join(', ')],
              ].map(([k, v]) => (
                <div key={k} className="flex items-start gap-3 pb-3" style={{ borderBottom: '1px solid var(--border)' }}>
                  <span className="text-[13px] w-20 flex-shrink-0" style={{ color: 'var(--text-3)' }}>{k}</span>
                  <span className="text-[13px]" style={{ color: 'var(--text-2)' }}>{v}</span>
                </div>
              ))}

              <div className="p-4 rounded-[18px]" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <p className="font-semibold text-[14px] mb-3" style={{ color: 'var(--text)' }}>Creator Score</p>
                <div className="flex items-center gap-4">
                  <div
                    className="w-[58px] h-[58px] rounded-full flex flex-col items-center justify-center"
                    style={{ border: `2px solid var(--accent)`, boxShadow: '0 0 16px var(--accent-glow)' }}
                  >
                    <span className="font-bold text-[20px]" style={{ color: 'var(--accent)' }}>82</span>
                  </div>
                  <div>
                    <p className="font-semibold" style={{ color: 'var(--text)' }}>{currentUser.badge}</p>
                    <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-3)' }}>Based on consistency, engagement, and community response</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Preferences Sheet */}
      <AnimatePresence>
        {showPrefs && (
          <>
            <motion.div
              className="fixed inset-0 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ background: 'rgba(0,0,0,.55)', backdropFilter: 'blur(4px)' }}
              onClick={() => setShowPrefs(false)}
            />
            <motion.div
              className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 px-5 pt-4 pb-10 rounded-t-[28px]"
              style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            >
              {/* Handle */}
              <div className="w-10 h-1 rounded-full mx-auto mb-5" style={{ background: 'var(--border-hi)' }} />

              <h3 className="font-bold text-[17px] mb-5" style={{ color: 'var(--text)' }}>Preferences</h3>

              {/* Dark / Light toggle */}
              <div
                className="flex items-center justify-between p-4 rounded-[16px] mb-3"
                style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[12px] flex items-center justify-center" style={{ background: 'var(--accent-dim)' }}>
                    {isDark
                      ? <Moon size={18} style={{ color: 'var(--accent)' }} />
                      : <Sun  size={18} style={{ color: 'var(--accent)' }} />
                    }
                  </div>
                  <div>
                    <p className="font-semibold text-[14px]" style={{ color: 'var(--text)' }}>
                      {isDark ? 'Dark Mode' : 'Light Mode'}
                    </p>
                    <p className="text-[12px]" style={{ color: 'var(--text-3)' }}>Currently {theme}</p>
                  </div>
                </div>

                {/* Toggle switch */}
                <motion.button
                  onClick={toggle}
                  whileTap={{ scale: 0.9 }}
                  className="relative"
                  style={{ width: 50, height: 28, borderRadius: 99, background: isDark ? 'var(--accent)' : 'var(--border-hi)' }}
                >
                  <motion.div
                    animate={{ x: isDark ? 24 : 2 }}
                    transition={{ type: 'spring', stiffness: 600, damping: 28 }}
                    className="absolute top-1 w-6 h-6 rounded-full"
                    style={{ background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,.25)' }}
                  />
                </motion.button>
              </div>

              {/* Other pref items */}
              {[
                { emoji: '🔔', label: 'Push Notifications', sub: 'Only for followed projects' },
                { emoji: '📧', label: 'Weekly Digest',      sub: 'Launchpad results + trending' },
              ].map(item => (
                <div
                  key={item.label}
                  className="flex items-center justify-between p-4 rounded-[16px] mb-3"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[22px]">{item.emoji}</span>
                    <div>
                      <p className="font-semibold text-[14px]" style={{ color: 'var(--text)' }}>{item.label}</p>
                      <p className="text-[12px]" style={{ color: 'var(--text-3)' }}>{item.sub}</p>
                    </div>
                  </div>
                  <div className="w-10 h-6 rounded-full" style={{ background: 'var(--accent)' }}>
                    <div className="translate-x-[18px] translate-y-[2px] w-5 h-5 rounded-full bg-white" style={{ boxShadow: '0 1px 4px rgba(0,0,0,.2)' }} />
                  </div>
                </div>
              ))}

              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => setShowPrefs(false)}
                className="w-full font-semibold text-[14px] mt-2"
                style={{ height: 50, borderRadius: 999, background: 'var(--yellow-dim)', color: 'var(--yellow)', border: '1px solid rgba(245,194,49,.25)' }}
              >
                Close
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="font-bold text-[18px]" style={{ color: 'var(--text)' }}>{value}</p>
      <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-3)' }}>{label}</p>
    </div>
  )
}

function EmptyState({ emoji, text, cta }) {
  return (
    <div className="py-12 flex flex-col items-center text-center px-6">
      <span className="text-[36px] mb-3">{emoji}</span>
      <p className="text-[14px]" style={{ color: 'var(--text-3)' }}>{text}</p>
      {cta && (
        <motion.button
          whileTap={{ scale: 0.93 }}
          className="mt-4 font-semibold text-[13px] px-5 py-2.5 rounded-full"
          style={{ background: 'var(--accent)', color: '#fff', boxShadow: '0 4px 16px var(--accent-glow)' }}
        >
          {cta}
        </motion.button>
      )}
    </div>
  )
}
