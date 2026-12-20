import Check from '@mui/icons-material/Check'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import { MIN_TOPICS, TOPICS } from '../data'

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
      <Box role="group" aria-label="Topics" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
        {TOPICS.map(({ id, label, icon: Icon }) => {
          const isSelected = selected.includes(id)
          return (
            <Chip
              key={id}
              label={label}
              clickable
              onClick={() => onToggle(id)}
              variant={isSelected ? 'filled' : 'outlined'}
              color={isSelected ? 'secondary' : 'default'}
              icon={isSelected ? <Check /> : <Icon />}
              aria-pressed={isSelected}
              sx={{
                ...(isSelected && {
                  // Selected chips turn squarer, so selection shows in shape as well as color.
                  borderRadius: '12px',
                  bgcolor: 'secondary.light',
                  color: 'secondary.dark',
                  borderColor: 'transparent',
                  '& .MuiChip-icon': { color: 'secondary.dark' },
                  '&:hover': { bgcolor: 'secondary.light' },
                }),
              }}
            />
          )
        })}
      </Box>
      <Typography role="status" variant="body2" color="textSecondary" sx={{ mt: 3 }}>
        {remaining > 0
          ? `Pick ${remaining} more to continue`
          : `${selected.length} selected`}
      </Typography>
    </>
  )
}
