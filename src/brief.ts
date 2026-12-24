import { TOPIC_BY_ID, allocateMinutes, type Setup } from './data'

export type Story = {
  topicId: string
  /** Position of the topic in the person's ranking, starting at 1. */
  rank: number
  title: string
  source: string
  /** One line on why this story is here. */
  why: string
  /** The text version of what is spoken. */
  text: string
  seconds: number
}

const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth']

/**
 * A sample brief for this prototype: one placeholder story per topic, timed by the person's ranking.
 * There is no real news here, and each story says so. Never fill this with invented headlines.
 */
export function buildBrief(setup: Setup): Story[] {
  const total = (setup.minutes ?? 10) * 60
  const shares = allocateMinutes(setup.topics, total)
  return setup.topics.map((id, i) => {
    const label = TOPIC_BY_ID[id].label
    return {
      topicId: id,
      rank: i + 1,
      title: `A sample story about ${label.toLowerCase().replace(/\bai\b/, 'AI')}`,
      source: 'Sample source',
      why: `You ranked ${label} ${ORDINALS[i] ?? `number ${i + 1}`}`,
      text: `This is a sample story for ${label}. In a real brief, you would hear a short summary here. The source would be named out loud, and the original would be one tap away.`,
      seconds: Math.max(15, Math.round(shares[id])),
    }
  })
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
