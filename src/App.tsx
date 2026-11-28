import { useRef, useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import BucketsView from './components/BucketsView'
import SortView from './components/SortView'
import ThoughtCard from './components/ThoughtCard'
import { useThoughts } from './hooks/useThoughts'
import FocusView from './components/FocusView'

type View = 'capture' | 'sort' | 'buckets' | 'focus'

function App() {
  const { thoughts, dispatch } = useThoughts()
  const [view, setView] = useState<View>('capture')
  const [text, setText] = useState('')
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const unsorted = thoughts.filter((t) => t.bucket === null)
  const sortedCount = thoughts.length - unsorted.length

  const addThought = () => {
    const trimmed = text.trim()
    if (!trimmed) return

    dispatch({
      type: 'add',
      thought: {
        id: crypto.randomUUID(),
        text: trimmed,
        createdAt: Date.now(),
        bucket: null,
      },
    })
    setText('')
    inputRef.current?.focus()
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    addThought()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      addThought()
    }
  }

  if (view === 'sort') {
    return (
      <div className="min-h-screen bg-stone-50 text-stone-900">
        <SortView
          thoughts={thoughts}
          onSort={(id, bucket) => dispatch({ type: 'sort', id, bucket })}
          onUndo={(id) => dispatch({ type: 'unsort', id })}
          onBack={() => setView('capture')}
          onViewLists={() => setView('buckets')}
        />
      </div>
    )
  }

  if (view === 'buckets') {
    return (
      <div className="min-h-screen bg-stone-50 text-stone-900">
        <BucketsView
          thoughts={thoughts}
          onMove={(id, bucket) => dispatch({ type: 'sort', id, bucket })}
          onRemove={(id) => dispatch({ type: 'remove', id })}
          onBack={() => setView('capture')}
          onFocus={() => setView('focus')}
        />
      </div>
    )
  }

  if (view === 'focus') {
    return (
      <div className="min-h-screen bg-stone-50 text-stone-900">
        <FocusView
          thoughts={thoughts}
          onDone={(id) => dispatch({ type: 'remove', id })}
          onNotNow={(id) => dispatch({ type: 'sort', id, bucket: 'later' })}
          onBack={() => setView('buckets')}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <main className="mx-auto max-w-2xl px-6 pb-24 pt-24">
        <div className="flex h-9 items-center justify-between">
          <p className="text-sm font-medium text-teal-600">Unload</p>
          {sortedCount > 0 && (
            <button
              onClick={() => setView('buckets')}
              className="rounded-full bg-white px-4 py-2 text-sm font-medium text-stone-700 ring-1 ring-black/5 transition-colors hover:bg-stone-100"
            >
              Your lists · {sortedCount}
            </button>
          )}
        </div>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          What's on your mind?
        </h1>

        <p className="mt-4 text-lg leading-8 text-stone-500">
          Get it out of your head and onto the page. No sorting, no pressure.
          We'll sort it together in a moment.
        </p>

        <form onSubmit={handleSubmit} className="mt-10">
          <textarea
            ref={inputRef}
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type whatever is swirling around..."
            className="w-full resize-none rounded-3xl bg-white p-6 text-lg shadow-sm ring-1 ring-black/5 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
          />

          <div className="mt-4 flex items-center justify-between gap-4">
            <button
              type="submit"
              className="rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-700"
            >
              Unload
            </button>
            <p className="text-sm text-stone-400">Enter to add · Shift + Enter for a new line</p>
          </div>
        </form>

        <div className="mt-12 flex h-9 items-center justify-between">
          {unsorted.length > 0 && (
            <>
              <p className="text-sm font-medium text-stone-500">
                {unsorted.length} {unsorted.length === 1 ? 'thought' : 'thoughts'} out of your head
              </p>
              <button
                onClick={() => setView('sort')}
                className="rounded-full bg-teal-500 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-600"
              >
                Sort them →
              </button>
            </>
          )}
        </div>

        <ul className="mt-4 space-y-3">
          {unsorted.map((thought) => (
            <ThoughtCard key={thought.id} thought={thought} />
          ))}
        </ul>

        <p className="mt-16 text-center text-sm text-stone-400">
          Saved on this device. Nothing leaves your browser.
        </p>
      </main>
    </div>
  )
}

export default App