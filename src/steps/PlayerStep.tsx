import Pause from '@mui/icons-material/Pause'
import PlayArrow from '@mui/icons-material/PlayArrow'
import Replay from '@mui/icons-material/Replay'
import SkipNext from '@mui/icons-material/SkipNext'
import SkipPrevious from '@mui/icons-material/SkipPrevious'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { buildBrief, formatClock } from '../brief'
import TopicArt from '../cards/TopicArt'
import { TOPIC_BY_ID, TOPICS, type Setup } from '../data'
import { motion } from '../theme'

const SEEK_SECONDS = 15

export default function PlayerStep({ setup }: { setup: Setup }) {
  const brief = useMemo(() => buildBrief(setup), [setup])
  const starts = useMemo(() => {
    let at = 0
    return brief.map((s) => {
      const start = at
      at += s.seconds
      return start
    })
  }, [brief])
  const total = brief.reduce((sum, s) => sum + s.seconds, 0)

  const [elapsed, setElapsed] = useState(0)
  const [wantsPlay, setWantsPlay] = useState(false)
  const [showText, setShowText] = useState(false)

  const finished = elapsed >= total
  const playing = wantsPlay && !finished
  const index = finished ? brief.length - 1 : Math.max(0, starts.findLastIndex((t) => t <= elapsed))
  const story = brief[index]
  const topic = TOPIC_BY_ID[story.topicId]

  // Simulated playback: there is no audio yet, so time just moves forward while "playing".
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setElapsed((e) => Math.min(total, e + 1)), 1000)
    return () => clearInterval(id)
  }, [playing, total])

  const seek = useCallback((seconds: number) => setElapsed(Math.min(total, Math.max(0, seconds))), [total])
  const toggle = useCallback(() => {
    if (elapsed >= total) {
      setElapsed(0)
      setWantsPlay(true)
    } else {
      setWantsPlay((p) => !p)
    }
  }, [elapsed, total])
  const next = useCallback(() => seek(starts[index + 1] ?? total), [seek, starts, index, total])
  const previous = useCallback(
    // Like most players: restart the story first, go to the one before if you are already at the start.
    () => seek(elapsed - starts[index] > 3 || index === 0 ? starts[index] : starts[index - 1]),
    [seek, elapsed, starts, index],
  )

  // Lock screen, headset and car controls.
  useEffect(() => {
    if (!('mediaSession' in navigator)) return
    const ms = navigator.mediaSession
    ms.metadata = new MediaMetadata({ title: story.title, artist: 'Morning Brief', album: topic.label })
    ms.playbackState = playing ? 'playing' : 'paused'
    const handlers: [MediaSessionAction, MediaSessionActionHandler][] = [
      ['play', toggle],
      ['pause', toggle],
      ['previoustrack', previous],
      ['nexttrack', next],
      ['seekbackward', () => seek(elapsed - SEEK_SECONDS)],
      ['seekforward', () => seek(elapsed + SEEK_SECONDS)],
    ]
    for (const [action, handler] of handlers) ms.setActionHandler(action, handler)
    return () => {
      for (const [action] of handlers) ms.setActionHandler(action, null)
    }
  }, [story, topic.label, playing, toggle, previous, next, seek, elapsed])

  const topicIndex = TOPICS.findIndex((t) => t.id === topic.id)
  const playLabel = finished ? 'Play again' : playing ? 'Pause' : 'Play'

  return (
    <>
      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', px: { xs: 2, sm: 3 }, pt: 1, pb: 2 }}>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            height: showText ? 120 : 260,
            borderRadius: '36px',
            transition: `height ${motion.spatialDefault}`,
            '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
          }}
        >
          <TopicArt topic={topic} index={topicIndex} iconSize={96} />
        </Box>

        <Typography variant="body2" color="textSecondary" sx={{ mt: 3 }}>
          {topic.label} · Story {index + 1} of {brief.length}
        </Typography>
        {/* Announced politely when the story changes. */}
        <Box aria-live="polite">
          <Typography variant="h5" component="h1" sx={{ mt: 0.5 }}>
            {finished ? "That's your brief" : story.title}
          </Typography>
          <Typography color="textSecondary" sx={{ mt: 1 }}>
            {finished ? 'You are up to date. This was a sample brief.' : `${story.why} · ${story.source}`}
          </Typography>
        </Box>

        <Button
          variant="text"
          aria-expanded={showText}
          aria-controls="story-text"
          onClick={() => setShowText((v) => !v)}
          sx={{ mt: 2, ml: -1.5 }}
        >
          {showText ? 'Hide the text' : 'Read the text'}
        </Button>
        {showText && (
          <Box id="story-text" sx={{ mt: 1 }}>
            <Typography>{story.text}</Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mt: 2 }}>
              This is a sample brief for the prototype. It has no real audio or news yet.
            </Typography>
          </Box>
        )}
      </Box>

      <Box sx={{ px: 3, pt: 1, pb: 3 }}>
        <Box
          role="progressbar"
          aria-label="Brief progress"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={elapsed}
          aria-valuetext={`${formatClock(elapsed)} of ${formatClock(total)}`}
          sx={{ display: 'flex', gap: '3px' }}
        >
          {brief.map((s, i) => {
            const done = Math.min(1, Math.max(0, (elapsed - starts[i]) / s.seconds))
            return (
              <Box key={s.topicId} sx={{ flex: s.seconds, height: 6, borderRadius: '3px', bgcolor: 'secondary.light', overflow: 'hidden' }}>
                <Box sx={{ height: '100%', width: `${done * 100}%`, bgcolor: 'primary.main' }} />
              </Box>
            )
          })}
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
          <Typography variant="body2" color="textSecondary">{formatClock(elapsed)}</Typography>
          <Typography variant="body2" color="textSecondary">−{formatClock(total - elapsed)}</Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 3, mt: 1 }}>
          <IconButton aria-label="Previous story" onClick={previous} sx={{ width: 64, height: 64 }}>
            <SkipPrevious fontSize="large" />
          </IconButton>
          <IconButton
            aria-label={playLabel}
            onClick={toggle}
            sx={{
              // Hero moment: the main control is the largest thing on screen, and its shape changes with state.
              width: 88,
              height: 88,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              borderRadius: playing ? '28px' : '44px',
              transition: `border-radius ${motion.spatialFast}, background-color ${motion.effectsDefault}`,
              '&:hover': { bgcolor: 'primary.main' },
              '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
            }}
          >
            {finished ? <Replay sx={{ fontSize: 44 }} /> : playing ? <Pause sx={{ fontSize: 44 }} /> : <PlayArrow sx={{ fontSize: 44 }} />}
          </IconButton>
          <IconButton aria-label="Next story" onClick={next} disabled={finished} sx={{ width: 64, height: 64 }}>
            <SkipNext fontSize="large" />
          </IconButton>
        </Box>
      </Box>
    </>
  )
}
