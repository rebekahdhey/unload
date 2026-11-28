import type { Thought } from '../types'

interface FocusViewProps {
  thoughts: Thought[]
  onDone: (id: string) => void
  onNotNow: (id: string) => void
  onBack: () => void
}

function FocusView({ thoughts, onDone, onNotNow, onBack }: FocusViewProps) {
  const queue = thoughts.filter((t) => t.bucket === 'do-next')
  const current = queue[queue.length - 1]
  const remaining = queue.length - 1

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col px-6 pb-16 pt-24">
      <button
        onClick={onBack}
        className="self-start text-sm font-medium text-stone-500 transition-colors hover:text-stone-900"
      >
        ← Back to lists
      </button>

      {current ? (
        <div key={current.id} className="flex flex-1 flex-col justify-center motion-safe:animate-rise">
          <p className="text-sm font-medium text-teal-600">Just this one</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {current.text}
          </h1>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onDone(current.id)}
              className="rounded-full bg-teal-500 px-8 py-4 text-base font-medium text-white transition-colors hover:bg-teal-600"
            >
              Done ✓
            </button>
            <button
              onClick={() => onNotNow(current.id)}
              className="rounded-full px-6 py-4 text-base font-medium text-stone-500 transition-colors hover:bg-stone-200/60"
            >
              Not now
            </button>
          </div>

          <p className="mt-10 text-sm text-stone-500">
            {remaining === 0
              ? 'This is the last one.'
              : `${remaining} more waiting. You do not need to think about them yet.`}
          </p>
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center text-center motion-safe:animate-rise">
          <p className="text-5xl">☀️</p>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight">Nothing left to do next.</h1>
          <p className="mt-3 text-stone-500">Take a breath. You earned it.</p>
          <button
            onClick={onBack}
            className="mt-8 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-700"
          >
            Back to lists
          </button>
        </div>
      )}
    </main>
  )
}

export default FocusView
