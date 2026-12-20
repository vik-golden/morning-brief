import Box from '@mui/material/Box'
import Radio from '@mui/material/Radio'
import Typography from '@mui/material/Typography'
import { TIME_OPTIONS } from '../data'
import { motion, tokens } from '../theme'

type Props = {
  minutes: number | null
  onChange: (minutes: number) => void
}

export default function TimeStep({ minutes, onChange }: Props) {
  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        How long is your listen?
      </Typography>
      <Typography color="textSecondary" sx={{ mb: 3 }}>
        We'll shape each morning's brief to fit your time.
      </Typography>
      <Box role="radiogroup" aria-label="Brief length" sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {TIME_OPTIONS.map((option) => {
          const selected = option.minutes === minutes
          return (
            // Native radios give arrow-key selection for free.
            <Box
              component="label"
              key={option.minutes}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                py: 1.5,
                px: 1,
                cursor: 'pointer',
                borderRadius: selected ? '28px' : '16px',
                border: '1px solid',
                borderColor: selected ? 'primary.main' : 'divider',
                bgcolor: selected ? 'primary.light' : 'transparent',
                transition: `border-radius ${motion.spatialFast}, background-color ${motion.effectsDefault}`,
                '&:has(:focus-visible)': { outline: `3px solid ${tokens.primary}`, outlineOffset: 2 },
              }}
            >
              <Radio
                name="brief-length"
                value={option.minutes}
                checked={selected}
                onChange={() => onChange(option.minutes)}
              />
              <Box sx={{ flex: 1 }}>
                <Typography variant="h6" component="div">
                  {option.minutes} min
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {option.label} · {option.hint}
                </Typography>
              </Box>
            </Box>
          )
        })}
      </Box>
    </>
  )
}
