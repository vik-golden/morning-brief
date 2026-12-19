import ArrowBack from '@mui/icons-material/ArrowBack'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import LinearProgress from '@mui/material/LinearProgress'
import Typography from '@mui/material/Typography'
import { useEffect, useState } from 'react'
import { MIN_TOPICS, TOPIC_BY_ID, type Setup } from './data'
import PriorityStep from './steps/PriorityStep'
import ReadyStep from './steps/ReadyStep'
import TimeStep from './steps/TimeStep'
import TopicsStep from './steps/TopicsStep'

const STORAGE_KEY = 'morning-brief-setup-v1'
const STEP_TITLES = ['Topics', 'Priorities', 'Time']

function loadSetup(): Setup {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Setup
      return {
        topics: (parsed.topics ?? []).filter((id) => id in TOPIC_BY_ID),
        minutes: parsed.minutes ?? null,
      }
    }
  } catch {
    // Storage can be unavailable or corrupt; fall back to a fresh setup.
  }
  return { topics: [], minutes: null }
}

export default function App() {
  const [setup, setSetup] = useState<Setup>(loadSetup)
  const [step, setStep] = useState(0) // 0-2 onboarding, 3 = ready

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(setup))
    } catch {
      // Ignore: persistence is a convenience in this prototype.
    }
  }, [setup])

  const isReady = step === STEP_TITLES.length
  const canContinue =
    (step === 0 && setup.topics.length >= MIN_TOPICS) ||
    step === 1 ||
    (step === 2 && setup.minutes !== null)

  function toggleTopic(id: string) {
    setSetup((s) => ({
      ...s,
      topics: s.topics.includes(id) ? s.topics.filter((t) => t !== id) : [...s.topics, id],
    }))
  }

  return (
    <Box
      sx={{
        maxWidth: 480,
        mx: 'auto',
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
      }}
    >
      <Box component="header" sx={{ px: 1, pt: 1.5, pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', minHeight: 48, gap: 0.5 }}>
          {step > 0 && (
            <IconButton aria-label="Back" onClick={() => setStep(step - 1)}>
              <ArrowBack />
            </IconButton>
          )}
          <Typography variant="body2" color="text.secondary" sx={{ pl: step > 0 ? 0 : 2 }}>
            {isReady ? 'Morning Brief' : `Step ${step + 1} of ${STEP_TITLES.length} · ${STEP_TITLES[step]}`}
          </Typography>
        </Box>
        {!isReady && (
          <LinearProgress
            variant="determinate"
            value={((step + 1) / STEP_TITLES.length) * 100}
            sx={{ mx: 2, mt: 0.5, height: 4, borderRadius: 2, bgcolor: 'secondary.light' }}
          />
        )}
      </Box>

      <Box component="main" sx={{ flex: 1, px: 3, pt: 3, pb: 4 }}>
        {step === 0 && <TopicsStep selected={setup.topics} onToggle={toggleTopic} />}
        {step === 1 && (
          <PriorityStep order={setup.topics} onChange={(topics) => setSetup((s) => ({ ...s, topics }))} />
        )}
        {step === 2 && (
          <TimeStep minutes={setup.minutes} onChange={(minutes) => setSetup((s) => ({ ...s, minutes }))} />
        )}
        {isReady && <ReadyStep setup={setup} />}
      </Box>

      <Box
        component="footer"
        sx={{
          position: 'sticky',
          bottom: 0,
          px: 3,
          py: 2,
          bgcolor: 'background.default',
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
        }}
      >
        {isReady ? (
          <Button variant="outlined" size="large" fullWidth onClick={() => setStep(0)}>
            Edit my setup
          </Button>
        ) : (
          <Button
            variant="contained"
            size="large"
            fullWidth
            disabled={!canContinue}
            onClick={() => setStep(step + 1)}
          >
            {step === STEP_TITLES.length - 1 ? 'Finish' : 'Continue'}
          </Button>
        )}
      </Box>
    </Box>
  )
}
