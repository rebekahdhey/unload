import { useEffect, useRef, useState } from 'react'
import type { Bucket, Thought } from '../types'

interface BucketOption {
  id: Bucket
  label: string
  hint: string
  className: string
}

const options: BucketOption[] = [
  {
    id: 'do-next',
    label: 'Do next',
    hint: 'Needs me, soon',
    className: 'bg-teal-500 text-white hover:bg-teal-600',
  },
  {
    id: 'later',
    label: 'Later',
    hint: 'Not today',
    className: 'bg-white text-stone-900 ring-1 ring-black/10 hover:bg-stone-100',
  },
  {
    id: 'let-go',
    label: 'Let go',
    hint: 'Not worth my energy',
    className: 'bg-stone-200 text-stone-700 hover:bg-stone-300',
  },
]

interface SortViewProps {
  thoughts: Thought[]
  onSort: (id: string, bucket: Bucket) => void
  onUndo: (id: string) => void
  onBack: () => void
  onViewLists: () => void
}

function SortView({ thoughts, onSort, onUndo, onBack, onViewLists }: SortViewProps) {
  const [lastSortedId, setLastSortedId] = useState<string | null>(null)
  const [isLeaving, setIsLeaving] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => window.clearTimeout(timer.current)
  }, [])

  const unsorted = thoughts.filter((t) => t.bucket === null)
  const current = unsorted[unsorted.length - 1]
  const sortedCount = thoughts.length - unsorted.length
  const progress = (sortedCount / (thoughts.length || 1)) * 100
  const countOf = (bucket: Bucket) => thoughts.filter((t) => t.bucket === bucket).length

  const commit = (id: string, bucket: Bucket) => {
    onSort(id, bucket)
    setLastSortedId(id)
    setIsLeaving(false)
  }

  const handleSort = (bucket: Bucket) => {
    if (!current || isLeaving) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (bucket === 'let-go' && !prefersReducedMotion) {
      setIsLeaving(true)
      const id = current.id
      timer.current = window.setTimeout(() => commit(id, bucket), 450)
      return
    }

    commit(current.id, bucket)
  }

  const handleUndo = () => {
    if (!lastSortedId) return
    onUndo(lastSortedId)
    setLastSortedId(null)
  }

  return (
    <main className="mx-auto max-w-2xl px-6 pb-24 pt-24">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-sm font-medium text-stone-500 transition-colors hover:text-stone-900"
        >
          ← Back
        </button>
        <button
          onClick={handleUndo}
          disabled={!lastSortedId}
          className="text-sm font-medium text-stone-500 transition-colors hover:text-stone-900 disabled:opacity-40 disabled:hover:text-stone-500"
        >
          Undo
        </button>
      </div>

      <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-stone-200">
        <div
          className="h-full rounded-full bg-teal-500 transition-[width] duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-stone-500">
        {sortedCount} of {thoughts.length} sorted
      </p>

      {current ? (
        <>
          <div
            key={current.id}
            className={`mt-10 flex min-h-48 items-center rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 ${
              isLeaving ? 'motion-safe:animate-float-away' : 'motion-safe:animate-rise'
            }`}
          >
            <p className="text-2xl font-medium leading-9 tracking-tight">{current.text}</p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleSort(option.id)}
                disabled={isLeaving}
                className={`rounded-2xl px-5 py-4 text-left transition-colors disabled:opacity-60 ${option.className}`}
              >
                <span className="block text-base font-semibold">{option.label}</span>
                <span className="mt-0.5 block text-sm opacity-70">{option.hint}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-16 text-center motion-safe:animate-rise">
          <p className="text-5xl">🌿</p>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight">All sorted.</h2>
          <p className="mt-3 text-stone-500">
            {countOf('do-next')} to do next · {countOf('later')} for later · {countOf('let-go')} let go
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              onClick={onViewLists}
              className="rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-700"
            >
              See my lists
            </button>
            <button
              onClick={onBack}
              className="rounded-full px-6 py-3 text-sm font-medium text-stone-500 transition-colors hover:bg-stone-200/60"
            >
              Add more thoughts
            </button>
          </div>
        </div>
      )}
    </main>
  )
}

export default SortView