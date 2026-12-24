import Check from '@mui/icons-material/Check'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import type { Topic } from '../data'
import { H, INK, W } from '../cards/art'
import TopicArt from '../cards/TopicArt'
import { motion } from '../theme'

type Props = {
  topic: Topic
  selected: boolean
  onToggle: () => void
}

export const CARD_WIDTH = 232

export default function TopicCard({ topic, selected, onToggle }: Props) {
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
        // Picked cards turn squarer and fill their check, so it shows in shape as well as color.
        // No outline or lift: either would break the white line that runs from card to card.
        borderRadius: selected ? '12px' : '36px',
        transition: `border-radius ${motion.spatialDefault}`,
        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
      }}
    >
      <TopicArt topic={topic} />
      <Box sx={{ position: 'absolute', top: 20, left: 20, right: 64, color: INK }}>
        <Typography variant="h5" component="span" sx={{ display: 'block', fontWeight: 500, lineHeight: 1.2 }}>
          {topic.label}
        </Typography>
      </Box>
      {/* An empty ring until picked, so it's clear the card can be picked. */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          top: 14,
          right: 14,
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: `2.5px solid ${INK}`,
          bgcolor: selected ? INK : 'transparent',
          color: 'common.white',
          display: 'grid',
          placeItems: 'center',
          transition: `background-color ${motion.effectsFast}`,
        }}
      >
        {selected && <Check />}
      </Box>
    </ButtonBase>
  )
}
