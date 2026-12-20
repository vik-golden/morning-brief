import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  type Announcements,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { restrictToVerticalAxis } from '@dnd-kit/modifiers'
import { CSS } from '@dnd-kit/utilities'
import DragIndicator from '@mui/icons-material/DragIndicator'
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUp from '@mui/icons-material/KeyboardArrowUp'
import IconButton from '@mui/material/IconButton'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { TOPIC_BY_ID } from '../data'
import { motion, tokens } from '../theme'

type Props = {
  order: string[]
  onChange: (order: string[]) => void
}

/** Off screen but still read aloud. */
const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
} as const

type RowProps = {
  id: string
  rank: number
  count: number
  onMove: (id: string, by: -1 | 1) => void
}

const unavailable = { '&[aria-disabled="true"]': { opacity: 0.38, cursor: 'default' } }

function Row({ id, rank, count, onMove }: RowProps) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } =
    useSortable({ id })
  const { label } = TOPIC_BY_ID[id]

  return (
    <Box
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      sx={{
        display: 'flex',
        alignItems: 'center',
        pr: 0.5,
        borderRadius: isDragging ? '28px' : '16px',
        bgcolor: isDragging ? 'primary.light' : tokens.surfaceContainer,
        boxShadow: isDragging ? 4 : 0,
        position: 'relative',
        zIndex: isDragging ? 1 : 0,
      }}
    >
      {/* The whole left side drags, so the target is large. A long press starts it on touch. */}
      <Box
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        aria-label={`${label}, ranked ${rank} of ${count}. Reorder`}
        sx={{
          flex: 1,
          minWidth: 0,
          minHeight: 64,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          pl: 1,
          borderRadius: '16px',
          cursor: 'grab',
          userSelect: 'none',
          WebkitTouchCallout: 'none',
          transition: `background-color ${motion.effectsFast}`,
          '&:focus-visible': { outline: `3px solid ${tokens.primary}` },
        }}
      >
        <DragIndicator fontSize="small" sx={{ color: 'text.secondary' }} />
        <Typography variant="body2" color="textSecondary" sx={{ minWidth: 16, fontWeight: 500 }}>
          {rank}
        </Typography>
        <Typography sx={{ flex: 1, py: 1 }}>{label}</Typography>
      </Box>
      <IconButton
        aria-label={`Move ${label} up`}
        aria-disabled={rank === 1}
        onClick={() => onMove(id, -1)}
        sx={unavailable}
      >
        <KeyboardArrowUp />
      </IconButton>
      <IconButton
        aria-label={`Move ${label} down`}
        aria-disabled={rank === count}
        onClick={() => onMove(id, 1)}
        sx={unavailable}
      >
        <KeyboardArrowDown />
      </IconButton>
    </Box>
  )
}

export default function PriorityStep({ order, onChange }: Props) {
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const [announcement, setAnnouncement] = useState('')

  function move(id: string, by: -1 | 1) {
    const from = order.indexOf(id)
    const to = from + by
    if (to < 0 || to >= order.length) return
    onChange(arrayMove(order, from, to))
    setAnnouncement(`${TOPIC_BY_ID[id].label} moved to ${to + 1} of ${order.length}`)
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return
    const from = order.indexOf(String(active.id))
    const to = order.indexOf(String(over.id))
    onChange(arrayMove(order, from, to))
  }

  // Read drag progress by topic name and position, not by internal id.
  const place = (id: string | number) => `${order.indexOf(String(id)) + 1} of ${order.length}`
  const name = (id: string | number) => TOPIC_BY_ID[String(id)].label
  const announcements: Announcements = {
    onDragStart: ({ active }) => `Picked up ${name(active.id)}, ranked ${place(active.id)}`,
    onDragOver: ({ active, over }) => (over ? `${name(active.id)} is at ${place(over.id)}` : undefined),
    onDragEnd: ({ active, over }) => `Dropped ${name(active.id)} at ${place(over?.id ?? active.id)}`,
    onDragCancel: ({ active }) => `Cancelled. ${name(active.id)} stays at ${place(active.id)}`,
  }

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        What matters most?
      </Typography>
      <Typography color="textSecondary" sx={{ mb: 3 }}>
        Drag or use the arrows. Higher topics get more airtime in your brief.
      </Typography>

      <Typography
        variant="body2"
        color="primary"
        sx={{ fontWeight: 500, mb: 1 }}
      >
        Hear more
      </Typography>
      <DndContext
        accessibility={{ announcements }}
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis]}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {order.map((id, i) => (
              <Row key={id} id={id} rank={i + 1} count={order.length} onMove={move} />
            ))}
          </Box>
        </SortableContext>
      </DndContext>
      <Typography
        variant="body2"
        color="textSecondary"
        sx={{ fontWeight: 500, mt: 1.5 }}
      >
        Hear less
      </Typography>
      <Box role="status" sx={visuallyHidden}>
        {announcement}
      </Box>
    </>
  )
}
