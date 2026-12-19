import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCenter,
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
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { TOPIC_BY_ID } from '../data'

type Props = {
  order: string[]
  onChange: (order: string[]) => void
}

function Row({ id, rank }: { id: string; rank: number }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } =
    useSortable({ id })
  const topic = TOPIC_BY_ID[id]
  const Icon = topic.icon

  return (
    <Box
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        px: 2,
        py: 1.5,
        borderRadius: 3,
        bgcolor: isDragging ? 'primary.light' : '#F3EDF7',
        boxShadow: isDragging ? '0 4px 12px rgba(0,0,0,0.18)' : 'none',
        position: 'relative',
        zIndex: isDragging ? 1 : 0,
      }}
    >
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ width: 20, textAlign: 'center', fontWeight: 500 }}
      >
        {rank}
      </Typography>
      <Icon sx={{ color: 'primary.main' }} />
      <Typography sx={{ flex: 1 }}>{topic.label}</Typography>
      <Box
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        aria-label={`Reorder ${topic.label}`}
        sx={{
          display: 'flex',
          p: 0.5,
          borderRadius: 2,
          cursor: 'grab',
          touchAction: 'none',
          color: 'text.secondary',
          '&:active': { cursor: 'grabbing' },
        }}
      >
        <DragIndicator />
      </Box>
    </Box>
  )
}

export default function PriorityStep({ order, onChange }: Props) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return
    const from = order.indexOf(String(active.id))
    const to = order.indexOf(String(over.id))
    onChange(arrayMove(order, from, to))
  }

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        What matters most?
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Drag to rank your topics. Higher topics get more airtime in your brief.
      </Typography>

      <Typography
        variant="body2"
        color="primary"
        sx={{ fontWeight: 500, mb: 1, letterSpacing: '0.08em', textTransform: 'uppercase' }}
      >
        Hear more
      </Typography>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis]}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {order.map((id, i) => (
              <Row key={id} id={id} rank={i + 1} />
            ))}
          </Box>
        </SortableContext>
      </DndContext>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ fontWeight: 500, mt: 1.5, letterSpacing: '0.08em', textTransform: 'uppercase' }}
      >
        Hear less
      </Typography>
    </>
  )
}
