import GraphicEq from '@mui/icons-material/GraphicEq'
import Box from '@mui/material/Box'
import LinearProgress from '@mui/material/LinearProgress'
import Typography from '@mui/material/Typography'
import { TOPIC_BY_ID, allocateMinutes, formatDuration, type Setup } from '../data'

export default function ReadyStep({ setup }: { setup: Setup }) {
  const total = setup.minutes ?? 10
  const shares = allocateMinutes(setup.topics, total)
  const max = Math.max(...Object.values(shares))

  return (
    <>
      <Box
        sx={{
          width: 64,
          height: 64,
          borderRadius: '50%',
          bgcolor: 'primary.light',
          color: 'primary.dark',
          display: 'grid',
          placeItems: 'center',
          mb: 3,
        }}
      >
        <GraphicEq fontSize="large" />
      </Box>
      <Typography variant="h4" component="h1" gutterBottom>
        You're all set
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Your {total}-minute brief will be ready every morning. Here's how your time is split.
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
                <Typography variant="body2" color="text.secondary">
                  ~{formatDuration(shares[id])}
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={(shares[id] / max) * 100}
                sx={{ height: 6, borderRadius: 3, bgcolor: 'secondary.light' }}
              />
            </Box>
          )
        })}
      </Box>
    </>
  )
}
