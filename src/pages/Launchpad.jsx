import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects, launchpadWeeks } from '../data'
import { TabBar, ProjectCard, Hr, listContainer, listItem, pageVariants } from '../ui'

const TABS = ['This Week', 'Winners', 'Upcoming', 'Hall of Fame']

export default function Launchpad() {
  const [tab, setTab] = useState('This Week')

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
        <div className="flex items-end justify-between">
          <div>
            <p style={{ fontWeight: 700, fontSize: 22, color: 'var(--text)', letterSpacing: '-0.02em' }}>Launchpad</p>
            <p style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 2 }}>Best ideas of the week, ranked by the community</p>
          </div>
          <span
            style={{
              fontSize: 10, fontWeight: 700, letterSpacing: '0.06em',
              color: 'var(--green)', textTransform: 'uppercase',
            }}
          >
            🟢 LIVE
          </span>
        </div>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      <div className="page-scroll overflow-y-auto">
        <AnimatePresence mode="wait">
          {tab === 'This Week'    && <ThisWeek    key="tw" />}
          {tab === 'Winners'      && <Winners     key="win" />}
          {tab === 'Upcoming'     && <Upcoming    key="up" />}
          {tab === 'Hall of Fame' && <HallOfFame  key="hof" />}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

function ThisWeek() {
  const week = launchpadWeeks[0]
  return (
    <motion.div variants={listContainer} initial="hidden" animate="show">
      {/* Week meta — inline, no panel */}
      <motion.div variants={listItem} className="px-4 pt-4 pb-3 flex items-center gap-3">
        <div>
          <p style={{ fontWeight: 600, fontSize: 13, color: 'var(--text)' }}>{week.weekLabel}</p>
          <div className="flex gap-4 mt-1">
            <span style={{ fontSize: 11, color: 'var(--accent)' }}>▲ Upvotes</span>
            <span style={{ fontSize: 11, color: 'var(--yellow)' }}>⬙ Saves</span>
            <span style={{ fontSize: 11, color: 'var(--text-3)' }}>✦ Comments</span>
          </div>
        </div>
      </motion.div>
      <Hr />

      <div className="px-4 pt-3 space-y-3">
        {week.entries.map((entry, i) => {
          const project = projects.find(p => p.id === entry.projectId)
          if (!project) return null
          return (
            <motion.div key={entry.projectId} variants={listItem}>
              {entry.rank === 1 && (
                <div className="flex items-center gap-2 mb-2">
                  <span style={{ color: 'var(--yellow)', fontSize: 13 }}>🏆</span>
                  <span style={{ fontWeight: 600, fontSize: 12, color: 'var(--yellow)' }}>Current Leader</span>
                  <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-3)' }}>
                    {entry.score.toLocaleString()} pts
                  </span>
                </div>
              )}
              <ProjectCard project={project} rank={entry.rank} index={i} />
            </motion.div>
          )
        })}
      </div>

      {/* Submit — inline text button, no panel */}
      <motion.div variants={listItem} className="px-4 py-5">
        <Hr className="mb-4" />
        <motion.button
          whileTap={{ scale: 0.96 }}
          className="w-full"
          style={{
            height: 48, borderRadius: 999, fontSize: 14, fontWeight: 600,
            border: '1px solid rgba(249,115,22,.25)', color: 'var(--accent)',
            background: 'none', cursor: 'pointer',
          }}
        >
          🚀 Submit Your Project
        </motion.button>
      </motion.div>
    </motion.div>
  )
}

function Winners() {
  const past = launchpadWeeks.filter(w => w.status === 'completed')
  return (
    <motion.div variants={listContainer} initial="hidden" animate="show">
      {past.map(week => {
        const winner = projects.find(p => p.id === week.winnerId)
        if (!winner) return null
        return (
          <div key={week.weekId}>
            <motion.div variants={listItem} className="px-4 pt-4 pb-2 flex items-center gap-2">
              <span style={{ color: 'var(--yellow)', fontSize: 14 }}>🏆</span>
              <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--text)' }}>{week.weekLabel}</span>
              <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 700, color: 'var(--yellow)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Winner</span>
            </motion.div>
            <div className="px-4">
              <motion.div variants={listItem}>
                <ProjectCard project={winner} index={0} />
              </motion.div>
            </div>
          </div>
        )
      })}
    </motion.div>
  )
}

function Upcoming() {
  const steps = [
    { day: 'Mon', label: 'Submissions open' },
    { day: 'Tue–Thu', label: 'Voting & engagement' },
    { day: 'Fri', label: 'Winners announced' },
    { day: 'Weekend', label: 'Featured interviews' },
  ]
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <div className="px-4 py-5">
        <p style={{ fontWeight: 600, fontSize: 15, color: 'var(--text)' }}>Week 25 opens Monday</p>
        <p style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 6, lineHeight: 1.6 }}>
          Submit early for best visibility. Projects are reviewed over the weekend.
        </p>
        <div className="mt-5">
          <motion.button
            whileTap={{ scale: 0.94 }}
            style={{
              width: '100%', height: 50, borderRadius: 999, fontSize: 14, fontWeight: 600,
              background: 'var(--accent)', color: '#fff',
              boxShadow: '0 4px 18px var(--accent-glow)', border: 'none', cursor: 'pointer',
            }}
          >
            Submit for Next Week
          </motion.button>
        </div>
      </div>

      <Hr className="mx-4" />
      <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', letterSpacing: '0.06em', textTransform: 'uppercase', padding: '16px 16px 6px' }}>
        How It Works
      </p>
      {steps.map((item, i) => (
        <div key={item.day}>
          <div className="flex items-center gap-4 px-4 py-3">
            <span style={{ width: 60, fontSize: 11, fontWeight: 600, color: 'var(--accent)', flexShrink: 0 }}>{item.day}</span>
            <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{item.label}</span>
          </div>
          {i < steps.length - 1 && <Hr className="mx-4" />}
        </div>
      ))}
    </motion.div>
  )
}

function HallOfFame() {
  const top = [...projects].sort((a, b) => b.interestScore - a.interestScore).slice(0, 4)
  return (
    <motion.div variants={listContainer} initial="hidden" animate="show">
      <motion.p
        variants={listItem}
        className="px-4 pt-4 pb-2"
        style={{ fontSize: 12, color: 'var(--text-3)' }}
      >
        🌟 All-time highest-performing projects on NEO
      </motion.p>
      <Hr />
      <div className="px-4 pt-3 space-y-3">
        {top.map((p, i) => (
          <motion.div key={p.id} variants={listItem}>
            <ProjectCard project={p} rank={i + 1} index={i} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
