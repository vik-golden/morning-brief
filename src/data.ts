import type { SvgIconComponent } from '@mui/icons-material'
import AccountBalanceOutlined from '@mui/icons-material/AccountBalanceOutlined'
import BiotechOutlined from '@mui/icons-material/BiotechOutlined'
import BrushOutlined from '@mui/icons-material/BrushOutlined'
import DirectionsCarOutlined from '@mui/icons-material/DirectionsCarOutlined'
import LocationCityOutlined from '@mui/icons-material/LocationCityOutlined'
import MemoryOutlined from '@mui/icons-material/MemoryOutlined'
import MovieOutlined from '@mui/icons-material/MovieOutlined'
import NewspaperOutlined from '@mui/icons-material/NewspaperOutlined'
import PublicOutlined from '@mui/icons-material/PublicOutlined'
import ShowChartOutlined from '@mui/icons-material/ShowChartOutlined'
import SportsSoccerOutlined from '@mui/icons-material/SportsSoccerOutlined'
import WbSunnyOutlined from '@mui/icons-material/WbSunnyOutlined'

export type Topic = { id: string; label: string; icon: SvgIconComponent }

export const TOPICS: Topic[] = [
  { id: 'top', label: 'Top stories', icon: NewspaperOutlined },
  { id: 'world', label: 'World', icon: PublicOutlined },
  { id: 'business', label: 'Business & markets', icon: ShowChartOutlined },
  { id: 'tech', label: 'Technology & AI', icon: MemoryOutlined },
  { id: 'science', label: 'Science & health', icon: BiotechOutlined },
  { id: 'sports', label: 'Sports', icon: SportsSoccerOutlined },
  { id: 'entertainment', label: 'Entertainment', icon: MovieOutlined },
  { id: 'culture', label: 'Culture & arts', icon: BrushOutlined },
  { id: 'policy', label: 'Politics & policy', icon: AccountBalanceOutlined },
  { id: 'local', label: 'Local news', icon: LocationCityOutlined },
  { id: 'weather', label: 'Weather', icon: WbSunnyOutlined },
  { id: 'traffic', label: 'Commute & traffic', icon: DirectionsCarOutlined },
]

export const TOPIC_BY_ID = Object.fromEntries(TOPICS.map((t) => [t.id, t])) as Record<
  string,
  Topic
>

export const MIN_TOPICS = 3

export const TIME_OPTIONS = [
  { minutes: 5, label: 'Quick hit', hint: 'Just the headlines' },
  { minutes: 10, label: 'Short commute', hint: 'Headlines plus context' },
  { minutes: 15, label: 'Standard', hint: 'A balanced brief' },
  { minutes: 20, label: 'Deep dive', hint: 'More depth on your top picks' },
  { minutes: 30, label: 'Full briefing', hint: 'Plenty of time for everything' },
]

export type Setup = {
  /** Topic ids, ordered from "hear more" (first) to "hear less" (last). */
  topics: string[]
  minutes: number | null
}

/** Share of the brief for each topic. Higher-ranked topics get more time. */
export function allocateMinutes(order: string[], total: number): Record<string, number> {
  const n = order.length
  const weights = order.map((_, i) => n - i)
  const sum = weights.reduce((a, b) => a + b, 0)
  return Object.fromEntries(order.map((id, i) => [id, (total * weights[i]) / sum]))
}

export function formatDuration(minutes: number): string {
  const seconds = Math.max(15, Math.round((minutes * 60) / 15) * 15)
  if (seconds < 60) return `${seconds} sec`
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return s === 0 ? `${m} min` : `${m} min ${s} sec`
}
