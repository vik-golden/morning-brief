import GraphicEq from '@mui/icons-material/GraphicEq'
import Box from '@mui/material/Box'
import LinearProgress from '@mui/material/LinearProgress'
import Typography from '@mui/material/Typography'
import { TOPIC_BY_ID, allocateMinutes, formatDuration, type Setup } from '../data'
import { motion } from '../theme'

export default function ReadyStep({ setup }: { setup: Setup }) {
  const total = setup.minutes ?? 10
  const shares = allocateMinutes(setup.topics, total)
  const max = Math.max(...Object.values(shares))

  return (
    <>
      <Box
        sx={{
          width: 96,
          height: 96,
          // Hero moment: the badge springs in and morphs from a circle.
          borderRadius: '32px 48px',
          animation: `arrive ${motion.spatialDefault} both`,
          '@keyframes arrive': { from: { transform: 'scale(0.4)', borderRadius: '48px' } },
          bgcolor: 'primary.light',
          color: 'primary.dark',
          display: 'grid',
          placeItems: 'center',
          mb: 3,
        }}
      >
        <GraphicEq sx={{ fontSize: 48 }} />
      </Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Your brief is ready
      </Typography>
      <Typography color="textSecondary" sx={{ mb: 3 }}>
        Here's how your {total} minutes are split. This is a prototype, so the brief is a sample with no audio yet.
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {setup.topics.map((id) => {
          const topic = TOPIC_BY_ID[id]
          const Icon = topic.icon
          return (
            <Box key={id}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.75 }}>
                <Icon sx={{ color: 'primary.main' }} fontSize="small" />
                <Typography sx={{ flex: 1 }}>{topic.label}</Typography>
                <Typography variant="body2" color="textSecondary">
                  ~{formatDuration(shares[id])}
                </Typography>
              </Box>
              <LinearProgress
                aria-hidden
                variant="determinate"
                value={(shares[id] / max) * 100}
                sx={{ height: 8, borderRadius: '4px', bgcolor: 'secondary.light' }}
              />
            </Box>
          )
        })}
      </Box>
    </>
  )
}
