import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects, launchpadWeeks } from '../data'
import { TabBar, ProjectCard, listContainer, listItem, pageVariants } from '../ui'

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
      <div className="px-4 pt-14 pb-3" style={{ background: 'var(--bg)' }}>
        <div className="flex items-start justify-between mb-1">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-bold text-[22px] tracking-tight"
              style={{ color: 'var(--text)', letterSpacing: '-0.02em' }}
            >
              Launchpad
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              className="text-[13px] mt-0.5"
              style={{ color: 'var(--text-3)' }}
            >
              Best ideas of the week, ranked by the community
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 500 }}
            className="text-right"
          >
            <span
              className="text-[10px] font-semibold px-2.5 py-1 rounded-full"
              style={{ background: 'var(--green-dim)', color: 'var(--green)' }}
            >
              🟢 LIVE
            </span>
            <p className="text-[11px] mt-1" style={{ color: 'var(--text-3)' }}>Ends Friday</p>
          </motion.div>
        </div>
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      <div className="page-scroll overflow-y-auto">
        {tab === 'This Week'    && <ThisWeek />}
        {tab === 'Winners'      && <Winners />}
        {tab === 'Upcoming'     && <Upcoming />}
        {tab === 'Hall of Fame' && <HallOfFame />}
      </div>
    </motion.div>
  )
}

function ThisWeek() {
  const week = launchpadWeeks[0]
  return (
    <motion.div
      className="p-4 space-y-4"
      variants={listContainer}
      initial="hidden"
      animate="show"
    >
      {/* Banner */}
      <motion.div
        variants={listItem}
        className="p-4 rounded-[18px]"
        style={{ background: 'var(--accent-dim)', border: '1px solid rgba(249,115,22,.22)' }}
      >
        <p className="font-semibold text-[13px]" style={{ color: 'var(--accent)' }}>
          🚀 {week.weekLabel}
        </p>
        <p className="text-[12px] mt-0.5 mb-3" style={{ color: 'var(--text-3)' }}>
          {week.entries.length} projects competing · Ranked by engagement
        </p>
        <div className="flex gap-4 text-[12px]" style={{ color: 'var(--text-3)' }}>
          <span style={{ color: 'var(--accent)' }}>▲ Upvotes</span>
          <span style={{ color: 'var(--yellow)' }}>⬙ Saves</span>
          <span>✦ Comments</span>
          <span>👥 Follows</span>
        </div>
      </motion.div>

      {week.entries.map((entry, i) => {
        const project = projects.find(p => p.id === entry.projectId)
        if (!project) return null
        return (
          <motion.div key={entry.projectId} variants={listItem}>
            {entry.rank === 1 && (
              <div className="flex items-center gap-2 mb-2">
                <span style={{ color: 'var(--yellow)', fontSize: 14 }}>🏆</span>
                <span className="font-semibold text-[12px]" style={{ color: 'var(--yellow)' }}>Current Leader</span>
                <span className="ml-auto text-[12px]" style={{ color: 'var(--text-3)' }}>
                  {entry.score.toLocaleString()} pts
                </span>
              </div>
            )}
            <ProjectCard project={project} rank={entry.rank} index={i} />
          </motion.div>
        )
      })}

      <motion.button
        variants={listItem}
        whileTap={{ scale: 0.96 }}
        className="w-full py-4 rounded-[18px] font-semibold text-[14px]"
        style={{ border: '1px solid rgba(249,115,22,.3)', color: 'var(--accent)' }}
      >
        🚀 Submit Your Project
      </motion.button>
    </motion.div>
  )
}

function Winners() {
  const past = launchpadWeeks.filter(w => w.status === 'completed')
  return (
    <motion.div
      className="p-4 space-y-5"
      variants={listContainer}
      initial="hidden"
      animate="show"
    >
      {past.map(week => {
        const winner = projects.find(p => p.id === week.winnerId)
        if (!winner) return null
        return (
          <motion.div key={week.weekId} variants={listItem}>
            <div className="flex items-center gap-2 mb-3">
              <span style={{ color: 'var(--yellow)' }}>🏆</span>
              <span className="font-semibold text-[14px]" style={{ color: 'var(--text)' }}>{week.weekLabel}</span>
            </div>
            <div className="relative">
              <ProjectCard project={winner} index={0} />
              <div
                className="absolute top-3 right-3 text-[11px] font-bold px-2.5 py-1 rounded-full"
                style={{ background: 'var(--yellow)', color: '#000' }}
              >
                WINNER
              </div>
            </div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}

function Upcoming() {
  return (
    <motion.div
      className="p-4 space-y-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="p-5 rounded-[20px] text-center" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
        <motion.span
          animate={{ y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="text-[36px] block mb-3"
        >
          📅
        </motion.span>
        <p className="font-semibold text-[15px]" style={{ color: 'var(--text)' }}>Week 25 opens Monday</p>
        <p className="text-[13px] mt-1.5 leading-relaxed" style={{ color: 'var(--text-3)' }}>
          Submit early for best chance of visibility. Projects reviewed over the weekend.
        </p>
        <motion.button
          whileTap={{ scale: 0.93 }}
          className="mt-4 w-full font-semibold text-[14px] py-3.5 rounded-full"
          style={{ background: 'var(--accent)', color: '#fff', boxShadow: '0 4px 18px var(--accent-glow)' }}
        >
          Submit for Next Week
        </motion.button>
      </div>

      <div className="p-4 rounded-[18px]" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
        <p className="font-semibold text-[14px] mb-3" style={{ color: 'var(--text)' }}>How Launchpad works</p>
        {[
          { day: 'Mon', label: 'Submissions open' },
          { day: 'Tue–Thu', label: 'Voting & engagement' },
          { day: 'Fri', label: 'Winners announced' },
          { day: 'Weekend', label: 'Featured interviews' },
        ].map((item, i) => (
          <motion.div
            key={item.day}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            className="flex items-center gap-3 mb-2"
          >
            <span className="w-16 text-[11px] font-semibold flex-shrink-0" style={{ color: 'var(--accent)' }}>{item.day}</span>
            <span className="text-[13px]" style={{ color: 'var(--text-2)' }}>{item.label}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

function HallOfFame() {
  const top = [...projects].sort((a, b) => b.interestScore - a.interestScore).slice(0, 4)
  return (
    <motion.div
      className="p-4 space-y-4"
      variants={listContainer}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={listItem} className="flex items-center gap-2">
        <span className="text-[20px]">🌟</span>
        <p className="text-[13px]" style={{ color: 'var(--text-3)' }}>All-time highest-performing projects</p>
      </motion.div>
      {top.map((p, i) => (
        <motion.div key={p.id} variants={listItem} className="relative">
          <ProjectCard project={p} rank={i + 1} index={i} />
          {i === 0 && (
            <div
              className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full"
              style={{ background: 'var(--yellow)', color: '#000' }}
            >
              ALL TIME #1
            </div>
          )}
        </motion.div>
      ))}
    </motion.div>
  )
}
