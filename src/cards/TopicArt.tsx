import Box from '@mui/material/Box'
import type { Topic } from '../data'
import { H, SCENES, W, sceneFor, sceneSvg } from './art'

export default function TopicArt({ topic, index, iconSize = 72 }: { topic: Topic; index: number; iconSize?: number }) {
  const scene = sceneFor(topic, index)
  const Icon = topic.icon
  return (
    <>
      <Box
        component="svg"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
        sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        dangerouslySetInnerHTML={{ __html: sceneSvg(topic.id, scene) }}
      />
      {!(topic.id in SCENES) && (
        <Icon
          aria-hidden
          sx={{ position: 'absolute', right: 20, bottom: 24, fontSize: iconSize, color: scene.ink, opacity: 0.35 }}
        />
      )}
    </>
  )
}
