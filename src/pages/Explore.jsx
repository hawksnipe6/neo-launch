import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell } from 'lucide-react'
import { projects } from '../data'
import { TabBar, ProjectCard, Hr, listContainer, listItem, pageVariants } from '../ui'

const TABS = ['For You', 'Trending', 'New', 'Categories']

const CATEGORIES = [
  { label: 'Hardware',       emoji: '🔧', count: 24 },
  { label: 'AI Tools',       emoji: '🤖', count: 31 },
  { label: 'Furniture',      emoji: '🪑', count: 18 },
  { label: 'Apps',           emoji: '📱', count: 42 },
  { label: 'Sustainability',  emoji: '🌱', count: 15 },
  { label: 'Consumer',       emoji: '🛍️', count: 27 },
  { label: 'Student',        emoji: '🎓', count: 12 },
  { label: 'Open Source',    emoji: '⚙️', count: 9  },
]

function sortedProjects(tab) {
  const p = [...projects]
  if (tab === 'Trending') return p.sort((a, b) => b.stats.upvotes - a.stats.upvotes)
  if (tab === 'New')      return p.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
  return p.sort((a, b) => b.interestScore - a.interestScore)
}

export default function Explore() {
  const [tab, setTab] = useState('For You')
  const [filterCat, setFilterCat] = useState(null)
  const [bellRing, setBellRing] = useState(false)
  const navigate = useNavigate()

  const list = sortedProjects(tab).filter(p => !filterCat || p.category === filterCat)

  function handleBell() {
    setBellRing(true)
    setTimeout(() => setBellRing(false), 700)
  }

  return (
    <motion.div
      className="flex flex-col h-full"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Header — no surface box, sits on raw bg */}
      <div className="px-4 pt-14 pb-3" style={{ background: 'var(--bg)' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              style={{
                width: 30, height: 30, borderRadius: 9,
                background: 'var(--accent)',
                boxShadow: '0 3px 12px var(--accent-glow)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, color: '#fff', fontSize: 13,
              }}
            >
              N
            </div>
            <span style={{ fontWeight: 700, fontSize: 17, letterSpacing: '-0.02em', color: 'var(--text)' }}>NEO</span>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.84 }}
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: 'none', border: '1px solid var(--hairline)', cursor: 'pointer' }}
            >
              <Search size={15} style={{ color: 'var(--text-3)' }} />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.84 }}
              onClick={handleBell}
              className="w-9 h-9 rounded-full flex items-center justify-center relative"
              style={{ background: 'none', border: '1px solid var(--hairline)', cursor: 'pointer' }}
            >
              <motion.div
                animate={bellRing ? { rotate: [-12, 12, -9, 9, -5, 5, 0] } : {}}
                transition={{ duration: 0.52 }}
              >
                <Bell size={15} style={{ color: 'var(--text-3)' }} />
              </motion.div>
              <span
                className="absolute top-2 right-2 rounded-full"
                style={{ width: 6, height: 6, background: 'var(--accent)' }}
              />
            </motion.button>
          </div>
        </div>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={t => { setTab(t); setFilterCat(null) }} />

      <div className="page-scroll overflow-y-auto">
        <AnimatePresence mode="wait">
          {tab === 'Categories' ? (
            /* Categories: simple 2-col grid, each row separated by hairline */
            <motion.div
              key="cats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {CATEGORIES.map((c, i) => (
                <div key={c.label}>
                  <motion.button
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => { setTab('For You'); setFilterCat(c.label) }}
                    className="w-full flex items-center gap-4 px-4 py-4"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                  >
                    <span style={{ fontSize: 22, lineHeight: 1 }}>{c.emoji}</span>
                    <span style={{ fontWeight: 500, fontSize: 14, color: 'var(--text)', flex: 1 }}>{c.label}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-3)' }}>{c.count}</span>
                  </motion.button>
                  <Hr className="mx-4" />
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={tab + filterCat}
              variants={listContainer}
              initial="hidden"
              animate="show"
              className="pt-1 px-4"
            >
              {filterCat && (
                <motion.div variants={listItem} className="flex items-center gap-2 py-3">
                  <span style={{ fontSize: 13, color: 'var(--text-3)' }}>Showing</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)' }}>{filterCat}</span>
                  <button
                    onClick={() => setFilterCat(null)}
                    style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--yellow)', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    Clear ✕
                  </button>
                </motion.div>
              )}

              {/* Launchpad strip — minimal inline banner, no box */}
              {tab === 'For You' && !filterCat && (
                <motion.button
                  variants={listItem}
                  onClick={() => navigate('/launchpad')}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center gap-3 py-3"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                >
                  <motion.span
                    animate={{ y: [0, -2, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                    style={{ fontSize: 20, lineHeight: 1 }}
                  >
                    🚀
                  </motion.span>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)' }}>Launchpad · Week 24 is live</span>
                    <span style={{ fontSize: 12, color: 'var(--text-3)', marginLeft: 8 }}>4 competing · Ends Fri</span>
                  </div>
                  <span style={{ color: 'var(--accent)', fontSize: 16 }}>→</span>
                </motion.button>
              )}

              {/* Hairline before first card when promo is shown */}
              {tab === 'For You' && !filterCat && <Hr />}

              {/* Cards — spaced, no border, hairline at bottom of each */}
              <div className="pt-3 space-y-3">
                {list.map((p, i) => (
                  <ProjectCard key={p.id} project={p} index={i} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
