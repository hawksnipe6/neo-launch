import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Settings, Sun, Moon } from 'lucide-react'
import { currentUser, projects } from '../data'
import { TabBar, ProjectRow, Avatar, Hr, listContainer, listItem, pageVariants } from '../ui'
import { useTheme } from '../theme'

const TABS = ['Projects', 'Collections', 'Saved', 'About']

const myProjects = projects.filter(p => p.creator.id === currentUser.id)
const savedProjs = projects.filter(p => p.interestScore >= 87)

const COLLECTIONS = [
  { name: 'Workspace Gear Worth Building', count: 4, emoji: '🖥️' },
  { name: 'AI Tools Worth Watching',       count: 7, emoji: '🤖' },
  { name: 'Sustainable Hardware',          count: 3, emoji: '🌱' },
]

export default function Profile() {
  const [tab, setTab]           = useState('Projects')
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
      {/* Cover — narrow strip, no heavy surface */}
      <div className="relative flex-shrink-0">
        <div style={{ height: 90, background: 'linear-gradient(130deg, #1e1b4b 0%, #F97316 70%, #ea580c 100%)' }} />

        <motion.button
          whileTap={{ scale: 0.84 }}
          onClick={() => setShowPrefs(true)}
          className="absolute top-12 right-4 w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,.4)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.1)' }}
        >
          <motion.div animate={showPrefs ? { rotate: 90 } : { rotate: 0 }} transition={{ duration: 0.22 }}>
            <Settings size={15} color="#fff" />
          </motion.div>
        </motion.button>

        {/* Avatar — sits below the cover strip */}
        <div className="px-4" style={{ marginTop: -28 }}>
          <div
            className="rounded-full"
            style={{ width: 64, height: 64, background: currentUser.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 700, border: '3px solid var(--bg)' }}
          >
            {currentUser.initials}
          </div>
        </div>
      </div>

      {/* Name / bio / status — flat, no card */}
      <div className="px-4 pt-3 pb-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p style={{ fontWeight: 700, fontSize: 19, color: 'var(--text)', letterSpacing: '-0.02em' }}>{currentUser.name}</p>
            <p style={{ fontSize: 12.5, color: 'var(--text-3)', marginTop: 2 }}>@{currentUser.username} · {currentUser.location}</p>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            style={{
              padding: '7px 16px', borderRadius: 999, fontSize: 12.5, fontWeight: 600,
              border: '1px solid var(--hairline)', color: 'var(--text)',
              background: 'none', cursor: 'pointer', flexShrink: 0,
            }}
          >
            Edit
          </motion.button>
        </div>

        <p style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 8, lineHeight: 1.6 }}>{currentUser.bio}</p>

        {/* Status */}
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--green)' }}>● {currentUser.status}</span>
          <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--accent)', background: 'var(--accent-dim)', borderRadius: 999, padding: '2px 8px' }}>
            {currentUser.badge}
          </span>
        </div>

        {/* Skills — comma-separated text, no chips */}
        <p style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 8 }}>
          {currentUser.skills.join('  ·  ')}
        </p>
      </div>

      <Hr />

      {/* Stats row — numbers with hairline vertical separators */}
      <div className="flex" style={{ paddingTop: 2, paddingBottom: 2 }}>
        {[
          { value: currentUser.projectCount, label: 'Projects' },
          { value: currentUser.followers.toLocaleString(), label: 'Followers' },
          { value: currentUser.following, label: 'Following' },
        ].map((s, i) => (
          <div key={s.label} className="flex-1 flex flex-col items-center py-3" style={{
            borderLeft: i > 0 ? '1px solid var(--hairline)' : 'none',
          }}>
            <span style={{ fontWeight: 700, fontSize: 17, color: 'var(--text)' }}>{s.value}</span>
            <span style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{s.label}</span>
          </div>
        ))}
      </div>

      <Hr />

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      <div className="page-scroll overflow-y-auto">
        <AnimatePresence mode="wait">
          {tab === 'Projects' && (
            <motion.div key="p" variants={listContainer} initial="hidden" animate="show">
              {myProjects.length === 0
                ? <Empty emoji="🚀" text="No projects yet." cta="Launch your first project" />
                : myProjects.map(p => <ProjectRow key={p.id} project={p} />)
              }
            </motion.div>
          )}

          {tab === 'Collections' && (
            <motion.div key="c" variants={listContainer} initial="hidden" animate="show">
              {COLLECTIONS.map((col, i) => (
                <motion.div key={col.name} variants={listItem}>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center gap-4 px-4 py-4"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                  >
                    <span style={{ fontSize: 22, lineHeight: 1 }}>{col.emoji}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 500, fontSize: 14, color: 'var(--text)' }}>{col.name}</p>
                      <p style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{col.count} projects</p>
                    </div>
                    <span style={{ color: 'var(--text-3)', fontSize: 15 }}>→</span>
                  </motion.button>
                  <Hr className="mx-4" />
                </motion.div>
              ))}
            </motion.div>
          )}

          {tab === 'Saved' && (
            <motion.div key="s" variants={listContainer} initial="hidden" animate="show">
              {savedProjs.map(p => <ProjectRow key={p.id} project={p} />)}
            </motion.div>
          )}

          {tab === 'About' && (
            <motion.div key="a" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              {[
                ['Role',     currentUser.role],
                ['Location', currentUser.location],
                ['Tools',    currentUser.tools.join(', ')],
                ['Skills',   currentUser.skills.join(', ')],
              ].map(([k, v], i) => (
                <div key={k}>
                  <div className="flex items-start gap-4 px-4 py-4">
                    <span style={{ fontSize: 12, color: 'var(--text-3)', width: 72, flexShrink: 0, paddingTop: 1 }}>{k}</span>
                    <span style={{ fontSize: 13, color: 'var(--text-2)', flex: 1 }}>{v}</span>
                  </div>
                  <Hr className="mx-4" />
                </div>
              ))}

              {/* Creator score — flat, no card box */}
              <div className="px-4 pt-5 pb-3">
                <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 14 }}>
                  Creator Score
                </p>
                <div className="flex items-center gap-4">
                  <div
                    className="flex flex-col items-center justify-center rounded-full"
                    style={{ width: 56, height: 56, border: '1.5px solid var(--accent)', boxShadow: '0 0 14px var(--accent-glow)' }}
                  >
                    <span style={{ fontWeight: 800, fontSize: 20, color: 'var(--accent)', lineHeight: 1 }}>82</span>
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>{currentUser.badge}</p>
                    <p style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 3 }}>Consistency · Engagement · Community</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Preferences bottom sheet */}
      <AnimatePresence>
        {showPrefs && (
          <>
            <motion.div
              className="fixed inset-0 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ background: 'rgba(0,0,0,.5)', backdropFilter: 'blur(4px)' }}
              onClick={() => setShowPrefs(false)}
            />
            <motion.div
              className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50"
              style={{ background: 'var(--bg)', borderTop: '1px solid var(--hairline)', paddingBottom: 'env(safe-area-inset-bottom)' }}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div style={{ width: 36, height: 4, borderRadius: 99, background: 'var(--hairline)' }} />
              </div>

              <div className="px-4 pt-2 pb-8">
                <p style={{ fontWeight: 700, fontSize: 17, color: 'var(--text)', marginBottom: 20 }}>Preferences</p>

                {/* Dark / Light toggle — flat row */}
                <div>
                  <div className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-3">
                      {isDark
                        ? <Moon size={17} style={{ color: 'var(--text-2)' }} />
                        : <Sun  size={17} style={{ color: 'var(--text-2)' }} />
                      }
                      <div>
                        <p style={{ fontWeight: 500, fontSize: 14, color: 'var(--text)' }}>
                          {isDark ? 'Dark Mode' : 'Light Mode'}
                        </p>
                        <p style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>Currently {theme}</p>
                      </div>
                    </div>

                    {/* Toggle switch */}
                    <motion.button
                      onClick={toggle}
                      whileTap={{ scale: 0.9 }}
                      style={{
                        width: 46, height: 26, borderRadius: 99,
                        background: isDark ? 'var(--accent)' : 'var(--hairline)',
                        border: 'none', cursor: 'pointer', position: 'relative', padding: 0,
                        boxShadow: isDark ? '0 2px 10px var(--accent-glow)' : 'none',
                      }}
                    >
                      <motion.div
                        animate={{ x: isDark ? 22 : 2 }}
                        transition={{ type: 'spring', stiffness: 600, damping: 28 }}
                        style={{ position: 'absolute', top: 3, width: 20, height: 20, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,.25)' }}
                      />
                    </motion.button>
                  </div>
                  <Hr />
                </div>

                {[
                  { emoji: '🔔', label: 'Push Notifications', sub: 'Only for followed projects', on: true },
                  { emoji: '📧', label: 'Weekly Digest',      sub: 'Launchpad results + trending', on: true },
                ].map((item, i) => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between py-4">
                      <div className="flex items-center gap-3">
                        <span style={{ fontSize: 18 }}>{item.emoji}</span>
                        <div>
                          <p style={{ fontWeight: 500, fontSize: 14, color: 'var(--text)' }}>{item.label}</p>
                          <p style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>{item.sub}</p>
                        </div>
                      </div>
                      <div style={{ width: 46, height: 26, borderRadius: 99, background: item.on ? 'var(--accent)' : 'var(--hairline)', position: 'relative', boxShadow: item.on ? '0 2px 10px var(--accent-glow)' : 'none' }}>
                        <div style={{ position: 'absolute', top: 3, left: item.on ? 22 : 2, width: 20, height: 20, borderRadius: '50%', background: '#fff', transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,.2)' }} />
                      </div>
                    </div>
                    <Hr />
                  </div>
                ))}

                {/* Close — yellow, as per design system */}
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setShowPrefs(false)}
                  className="w-full mt-5"
                  style={{
                    height: 48, borderRadius: 999, fontSize: 14, fontWeight: 600,
                    background: 'var(--yellow-dim)', color: 'var(--yellow)',
                    border: '1px solid rgba(245,194,49,.2)', cursor: 'pointer',
                  }}
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function Empty({ emoji, text, cta }) {
  return (
    <div className="py-14 flex flex-col items-center text-center px-6">
      <span style={{ fontSize: 36, marginBottom: 12 }}>{emoji}</span>
      <p style={{ fontSize: 14, color: 'var(--text-3)' }}>{text}</p>
      {cta && (
        <motion.button
          whileTap={{ scale: 0.93 }}
          style={{
            marginTop: 16, padding: '10px 20px', borderRadius: 999,
            fontSize: 13, fontWeight: 600,
            background: 'var(--accent)', color: '#fff',
            boxShadow: '0 4px 16px var(--accent-glow)',
            border: 'none', cursor: 'pointer',
          }}
        >
          {cta}
        </motion.button>
      )}
    </div>
  )
}
