import { useState } from 'react'
import { Search } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { creators } from '../data'
import { TabBar, CreatorCard, listContainer, listItem, pageVariants } from '../ui'

const TABS = ['Creators', 'Collaborators', 'Investors', 'Mentors']

const typeFilter = {
  Creators:      c => c.type.includes('creator'),
  Collaborators: c => c.type.includes('collaborator'),
  Investors:     c => c.type.includes('investor'),
  Mentors:       c => c.type.includes('mentor'),
}

export default function Network() {
  const [tab, setTab] = useState('Creators')
  const [query, setQuery] = useState('')

  const list = creators
    .filter(typeFilter[tab] || (() => true))
    .filter(c =>
      !query || c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.role.toLowerCase().includes(query.toLowerCase())
    )

  return (
    <motion.div
      className="flex flex-col h-full"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="px-4 pt-14 pb-3" style={{ background: 'var(--bg)' }}>
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-bold text-[22px] tracking-tight"
          style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}
        >
          Network
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 }}
          className="text-[13px] mt-0.5 mb-4"
          style={{ color: 'var(--text-3)' }}
        >
          Find people building things worth building
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-2 rounded-[14px] px-3 py-2.5"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
        >
          <Search size={15} style={{ color: 'var(--text-3)' }} />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search people..."
            className="flex-1 text-[14px] bg-transparent outline-none"
            style={{ color: 'var(--text)' }}
          />
        </motion.div>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      <div className="page-scroll overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            className="p-4 space-y-3"
            variants={listContainer}
            initial="hidden"
            animate="show"
          >
            {/* Contextual banner */}
            {tab === 'Collaborators' && (
              <motion.div
                variants={listItem}
                className="p-3.5 rounded-[16px]"
                style={{ background: 'var(--accent-dim)', border: '1px solid rgba(249,115,22,.22)' }}
              >
                <p className="font-semibold text-[13px]" style={{ color: 'var(--accent)' }}>🤝 Open Roles Available</p>
                <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-3)' }}>12 projects looking for collaborators this week</p>
              </motion.div>
            )}
            {tab === 'Investors' && (
              <motion.div
                variants={listItem}
                className="p-3.5 rounded-[16px]"
                style={{ background: 'rgba(245,194,49,.08)', border: '1px solid rgba(245,194,49,.22)' }}
              >
                <p className="font-semibold text-[13px]" style={{ color: 'var(--yellow)' }}>📈 Investor Activity</p>
                <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-3)' }}>3 investors browsing hardware projects right now</p>
              </motion.div>
            )}

            {list.length === 0 ? (
              <motion.div variants={listItem} className="py-14 flex flex-col items-center text-center px-6">
                <span className="text-[36px] mb-3">🔍</span>
                <p className="text-[14px]" style={{ color: 'var(--text-3)' }}>No results found</p>
              </motion.div>
            ) : (
              list.map(c => <CreatorCard key={c.id} creator={c} />)
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
