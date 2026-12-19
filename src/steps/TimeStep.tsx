import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import RadioButtonChecked from '@mui/icons-material/RadioButtonChecked'
import RadioButtonUnchecked from '@mui/icons-material/RadioButtonUnchecked'
import { TIME_OPTIONS } from '../data'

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
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        We'll shape each morning's brief to fit your time.
      </Typography>
      <Box role="radiogroup" aria-label="Brief length" sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {TIME_OPTIONS.map((option) => {
          const selected = option.minutes === minutes
          return (
            <ButtonBase
              key={option.minutes}
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.minutes)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                gap: 2,
                p: 2,
                borderRadius: 4,
                textAlign: 'left',
                border: '1px solid',
                borderColor: selected ? 'primary.main' : 'divider',
                bgcolor: selected ? 'primary.light' : 'transparent',
              }}
            >
              {selected ? (
                <RadioButtonChecked color="primary" />
              ) : (
                <RadioButtonUnchecked sx={{ color: 'text.secondary' }} />
              )}
              <Box sx={{ flex: 1 }}>
                <Typography variant="h6" component="div">
                  {option.minutes} min
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {option.label} · {option.hint}
                </Typography>
              </Box>
            </ButtonBase>
          )
        })}
      </Box>
    </>
  )
}
