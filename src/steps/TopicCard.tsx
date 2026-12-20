import Check from '@mui/icons-material/Check'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import type { Topic } from '../data'
import { H, W, sceneFor } from '../cards/art'
import TopicArt from '../cards/TopicArt'
import { motion } from '../theme'

type Props = {
  topic: Topic
  index: number
  selected: boolean
  onToggle: () => void
}

export const CARD_WIDTH = 232

export default function TopicCard({ topic, index, selected, onToggle }: Props) {
  const scene = sceneFor(topic, index)
  return (
    <ButtonBase
      onClick={onToggle}
      aria-pressed={selected}
      aria-label={topic.label}
      sx={{
        position: 'relative',
        flex: `0 0 ${CARD_WIDTH}px`,
        height: (CARD_WIDTH * H) / W,
        scrollSnapAlign: 'center',
        overflow: 'hidden',
        display: 'block',
        textAlign: 'left',
        // Selected cards turn squarer and lift, so selection shows in shape, not only color.
        borderRadius: selected ? '20px' : '36px',
        // Ring sits above the picture; an inset shadow on the button would be painted underneath it.
        '&::after': {
          content: '""',
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          pointerEvents: 'none',
          boxShadow: selected ? (t) => `inset 0 0 0 4px ${t.palette.primary.main}` : 'none',
        },
        transform: selected ? 'translateY(-6px)' : 'none',
        transition: `border-radius ${motion.spatialDefault}, transform ${motion.spatialFast}`,
        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
      }}
    >
      <TopicArt topic={topic} index={index} />
      <Box sx={{ position: 'absolute', top: 20, left: 20, right: 64, color: scene.ink }}>
        <Typography variant="h5" component="span" sx={{ display: 'block', fontWeight: 500, lineHeight: 1.2 }}>
          {topic.label}
        </Typography>
      </Box>
      {selected && (
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            top: 14,
            right: 14,
            width: 40,
            height: 40,
            borderRadius: '50%',
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <Check />
        </Box>
      )}
    </ButtonBase>
  )
}
