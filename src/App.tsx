import { useRef, useState } from "react"
import type { Thought } from "./types"
import ThoughtCard from "./components/ThoughtCard"
import type { FormEvent, KeyboardEvent } from 'react'

function App() {
  const [text, setText] = useState('')
  const [thoughts, setThoughts] = useState<Thought[]>([])
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const addThought = () => {
    const trimmed = text.trim()
    if (!trimmed) return

    setThoughts((current) => [
      { id: crypto.randomUUID(), text: trimmed, createdAt: Date.now(), bucket: null },
      ...current,
    ])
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

  return(
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <main className="mx-auto min-h-screen max-w-2xl flex-col justify-center px-6 py-16">
        <p className="text-sm font-medium text-teal-600">Unload</p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          What's on your mind?
        </h1>

        <p className="mt-4 text-lg leading-8 text-stone-500">
          Get it out of your head and onto the pafe. No sorting, no pressure.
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
          </div>
        </form>

        <div className="mt-12 h-6">
          {thoughts.length > 0 && (
            <p className="text-sm font-medium text-stone-500">
              {thoughts.length} {thoughts.length === 1 ? 'thought' : 'thoughts'} out of your head
            </p>
          )}
        </div>

        <ul className="mt-4 space-y-3">
          {thoughts.map((thought) => (
            <ThoughtCard key={thought.id} thought={thought} />
          ))}
        </ul>
      </main>
    </div>
  )
}

export default App