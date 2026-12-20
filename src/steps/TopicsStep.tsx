import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { MIN_TOPICS, TOPICS } from '../data'
import TopicCard from './TopicCard'

type Props = {
  selected: string[]
  onToggle: (id: string) => void
}

export default function TopicsStep({ selected, onToggle }: Props) {
  const remaining = Math.max(0, MIN_TOPICS - selected.length)
  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        What do you want to hear about?
      </Typography>
      <Typography color="textSecondary" sx={{ mb: 3 }}>
        Pick the topics for your morning brief. You can change these any time.
      </Typography>
      <Box
        role="group"
        aria-label="Topics"
        // Bleeds to the screen edges so the next card peeks in, showing there is more to scroll.
        sx={{
          display: 'flex',
          gap: 2,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          mx: { xs: -2, sm: -3 },
          px: { xs: 2, sm: 3 },
          scrollPaddingInline: { xs: 2, sm: 3 },
          pt: 1.5,
          pb: 2,
        }}
      >
        {TOPICS.map((topic, i) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            index={i}
            selected={selected.includes(topic.id)}
            onToggle={() => onToggle(topic.id)}
          />
        ))}
      </Box>
      <Typography role="status" variant="body2" color="textSecondary" sx={{ mt: 3 }}>
        {remaining > 0
          ? `Pick ${remaining} more to continue`
          : `${selected.length} selected`}
      </Typography>
    </>
  )
}
