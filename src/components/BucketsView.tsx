import { useState } from 'react'
import type { Bucket, Thought } from '../types'

interface Tab {
  id: Bucket
  label: string
  empty: string
}

const tabs: Tab[] = [
  { id: 'do-next', label: 'Do next', empty: 'Nothing waiting. Enjoy the quiet.' },
  { id: 'later', label: 'Later', empty: 'Nothing parked for later.' },
  { id: 'let-go', label: 'Let go', empty: 'Nothing released yet.' },
]

interface BucketsViewProps {
  thoughts: Thought[]
  onMove: (id: string, bucket: Bucket) => void
  onRemove: (id: string) => void
  onBack: () => void
  onFocus: () => void
}

function BucketsView({ thoughts, onMove, onRemove, onBack, onFocus }: BucketsViewProps) {
  const [active, setActive] = useState<Bucket>('do-next')

  const activeTab = tabs.find((t) => t.id === active) ?? tabs[0]
  const items = thoughts.filter((t) => t.bucket === active)
  const countOf = (bucket: Bucket) => thoughts.filter((t) => t.bucket === bucket).length

  return (
    <main className="mx-auto max-w-2xl px-6 pb-24 pt-24">
      <button
        onClick={onBack}
        className="text-sm font-medium text-stone-500 transition-colors hover:text-stone-900"
      >
        ← Back
      </button>

      <h1 className="mt-6 text-4xl font-semibold tracking-tight">Your lists</h1>

      <div className="mt-8 flex gap-1 rounded-full bg-stone-200/70 p-1">
        {tabs.map((tab) => {
          const isActive = tab.id === active
          return (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              aria-pressed={isActive}
              className={`flex-1 rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              {tab.label}
              <span className="ml-1.5 text-stone-400">{countOf(tab.id)}</span>
            </button>
          )
        })}
      </div>

      {active === 'do-next' && items.length > 0 && (
        <button
          onClick={onFocus}
          className="mt-6 w-full rounded-2xl bg-teal-500 px-5 py-4 text-left text-white transition-colors hover:bg-teal-600"
        >
          <span className="block text-base font-semibold">Focus on one</span>
          <span className="mt-0.5 block text-sm opacity-80">Hide everything else and do just the next thing</span>
        </button>
      )}

      {items.length === 0 ? (
        <p className="mt-6 rounded-3xl border border-dashed border-stone-300 px-6 py-14 text-center text-stone-400">
          {activeTab.empty}
        </p>
      ) : (
        <ul className="mt-6 space-y-3">
          {items.map((thought) => (
            <li
              key={thought.id}
              className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="text-[15px] leading-7">{thought.text}</p>
                <button
                  onClick={() => onRemove(thought.id)}
                  aria-label={`Delete: ${thought.text}`}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-900"
                >
                  ✕
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {tabs
                  .filter((t) => t.id !== active)
                  .map((t) => (
                    <button
                      key={t.id}
                      onClick={() => onMove(thought.id, t.id)}
                      className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-200"
                    >
                      Move to {t.label}
                    </button>
                  ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default BucketsView