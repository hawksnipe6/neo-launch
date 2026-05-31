import { useState } from 'react'
import { Search } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { creators } from '../data'
import { TabBar, CreatorRow, Hr, listContainer, pageVariants } from '../ui'

const TABS = ['Creators', 'Collaborators', 'Investors', 'Mentors']

const typeFilter = {
  Creators:      c => c.type.includes('creator'),
  Collaborators: c => c.type.includes('collaborator'),
  Investors:     c => c.type.includes('investor'),
  Mentors:       c => c.type.includes('mentor'),
}

export default function Network() {
  const [tab, setTab]     = useState('Creators')
  const [query, setQuery] = useState('')

  const list = creators
    .filter(typeFilter[tab] || (() => true))
    .filter(c =>
      !query ||
      c.name.toLowerCase().includes(query.toLowerCase()) ||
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
      {/* Header — flat */}
      <div className="px-4 pt-14 pb-3" style={{ background: 'var(--bg)' }}>
        <p style={{ fontWeight: 700, fontSize: 22, color: 'var(--text)', letterSpacing: '-0.02em' }}>Network</p>
        <p style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 2, marginBottom: 14 }}>
          Find people building things worth building
        </p>

        {/* Search — borderless, underline only */}
        <div className="flex items-center gap-2" style={{ borderBottom: '1px solid var(--hairline)', paddingBottom: 10 }}>
          <Search size={14} style={{ color: 'var(--text-3)' }} />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search people…"
            className="flex-1 bg-transparent outline-none"
            style={{ fontSize: 14, color: 'var(--text)' }}
          />
        </div>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      <div className="page-scroll overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            variants={listContainer}
            initial="hidden"
            animate="show"
          >
            {/* Contextual note — inline, no panel */}
            {tab === 'Collaborators' && (
              <p className="px-4 pt-4 pb-2" style={{ fontSize: 12, color: 'var(--accent)' }}>
                🤝 12 active projects looking for collaborators this week
              </p>
            )}
            {tab === 'Investors' && (
              <p className="px-4 pt-4 pb-2" style={{ fontSize: 12, color: 'var(--yellow)' }}>
                📈 3 investors browsing hardware projects right now
              </p>
            )}
            {(tab === 'Collaborators' || tab === 'Investors') && <Hr className="mx-4" />}

            {list.length === 0 ? (
              <div className="py-14 flex flex-col items-center text-center px-6">
                <span style={{ fontSize: 36, marginBottom: 12 }}>🔍</span>
                <p style={{ fontSize: 14, color: 'var(--text-3)' }}>No results found</p>
              </div>
            ) : (
              list.map(c => <CreatorRow key={c.id} creator={c} />)
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
