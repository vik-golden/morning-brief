import Box from '@mui/material/Box'
import type { Topic } from '../data'
import { H, LINE_BEYOND, SCENES, W, WIDE_VIEW } from './art'

/** The picture for a topic, filling its parent. Decorative: the topic name is always shown as text. */
export default function TopicArt({ topic, wide = false }: { topic: Topic; wide?: boolean }) {
  const { color, art } = SCENES[topic.id]
  return (
    <Box
      component="svg"
      viewBox={wide ? WIDE_VIEW : `0 0 ${W} ${H}`}
      preserveAspectRatio={wide ? 'xMidYMid meet' : 'xMidYMid slice'}
      aria-hidden
      sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', bgcolor: color }}
      dangerouslySetInnerHTML={{ __html: wide ? LINE_BEYOND + art : art }}
    />
  )
}
