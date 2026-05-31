import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell } from 'lucide-react'
import { projects } from '../data'
import { TabBar, ProjectCard, listContainer, listItem, pageVariants } from '../ui'

const TABS = ['For You', 'Trending', 'New', 'Categories']

const CATEGORIES = [
  { label: 'Hardware',      emoji: '🔧', count: 24, color: '#3B82F6' },
  { label: 'AI Tools',      emoji: '🤖', count: 31, color: 'var(--accent)' },
  { label: 'Furniture',     emoji: '🪑', count: 18, color: '#A78BFA' },
  { label: 'Apps',          emoji: '📱', count: 42, color: '#22C55E' },
  { label: 'Sustainability', emoji: '🌱', count: 15, color: '#10B981' },
  { label: 'Consumer',      emoji: '🛍️', count: 27, color: 'var(--yellow)' },
  { label: 'Student',       emoji: '🎓', count: 12, color: '#F43F5E' },
  { label: 'Open Source',   emoji: '⚙️', count: 9,  color: '#737373' },
]

function sortedProjects(tab) {
  const p = [...projects]
  if (tab === 'Trending') return p.sort((a, b) => b.stats.upvotes - a.stats.upvotes)
  if (tab === 'New') return p.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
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
      {/* Header */}
      <div className="px-4 pt-14 pb-3" style={{ background: 'var(--bg)' }}>
        <div className="flex items-center justify-between mb-4">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 }}
            className="flex items-center gap-2"
          >
            <div
              className="w-8 h-8 rounded-[10px] flex items-center justify-center font-bold text-[14px]"
              style={{ background: 'var(--accent)', color: '#fff', boxShadow: '0 4px 14px var(--accent-glow)' }}
            >
              N
            </div>
            <span className="font-bold text-[18px] tracking-tight" style={{ color: 'var(--text)' }}>NEO</span>
          </motion.div>

          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.86 }}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              <Search size={16} style={{ color: 'var(--text-3)' }} />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.86 }}
              onClick={handleBell}
              className="w-10 h-10 rounded-full flex items-center justify-center relative"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              <motion.div
                animate={bellRing ? { rotate: [-12, 12, -10, 10, -6, 6, 0] } : {}}
                transition={{ duration: 0.55, ease: 'easeOut' }}
              >
                <Bell size={16} style={{ color: 'var(--text-3)' }} />
              </motion.div>
              <motion.span
                animate={bellRing ? { scale: [1, 1.6, 1] } : {}}
                className="absolute top-2 right-2 w-2 h-2 rounded-full"
                style={{ background: 'var(--accent)' }}
              />
            </motion.button>
          </div>
        </div>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={t => { setTab(t); setFilterCat(null) }} />

      <div className="page-scroll overflow-y-auto">
        <AnimatePresence mode="wait">
          {tab === 'Categories' ? (
            <motion.div
              key="cats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-4 grid grid-cols-2 gap-3"
            >
              {CATEGORIES.map((c, i) => (
                <motion.button
                  key={c.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  whileTap={{ scale: 0.93 }}
                  onClick={() => { setTab('For You'); setFilterCat(c.label) }}
                  className="text-left p-4 rounded-[18px]"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                >
                  <span className="text-[26px] block">{c.emoji}</span>
                  <p className="font-semibold text-[14px] mt-2" style={{ color: 'var(--text)' }}>{c.label}</p>
                  <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-3)' }}>{c.count} projects</p>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={tab + filterCat}
              className="p-4 space-y-4"
              variants={listContainer}
              initial="hidden"
              animate="show"
            >
              {filterCat && (
                <motion.div variants={listItem} className="flex items-center gap-2">
                  <span className="text-[13px]" style={{ color: 'var(--text-3)' }}>Showing:</span>
                  <span
                    className="text-[13px] font-medium px-3 py-1 rounded-full"
                    style={{ color: 'var(--accent)', background: 'var(--accent-dim)', border: '1px solid rgba(249,115,22,.2)' }}
                  >
                    {filterCat}
                  </span>
                  <button
                    onClick={() => setFilterCat(null)}
                    className="text-[13px] ml-auto font-medium"
                    style={{ color: 'var(--yellow)' }}
                  >
                    Clear ✕
                  </button>
                </motion.div>
              )}

              {/* Launchpad promo */}
              {tab === 'For You' && !filterCat && (
                <motion.button
                  variants={listItem}
                  onClick={() => navigate('/launchpad')}
                  whileTap={{ scale: 0.97 }}
                  className="w-full p-4 rounded-[18px] flex items-center gap-3"
                  style={{
                    background: 'var(--accent-dim)',
                    border: '1px solid rgba(249,115,22,.22)',
                  }}
                >
                  <motion.span
                    animate={{ y: [0, -3, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                    className="text-[26px]"
                  >
                    🚀
                  </motion.span>
                  <div className="text-left">
                    <p className="font-semibold text-[13px]" style={{ color: 'var(--accent)' }}>
                      Launchpad · Week 24 is live
                    </p>
                    <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-3)' }}>
                      4 projects competing · Ends Friday
                    </p>
                  </div>
                  <span className="ml-auto text-[18px]" style={{ color: 'var(--accent)' }}>→</span>
                </motion.button>
              )}

              {list.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
