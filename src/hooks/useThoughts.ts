import { useEffect, useReducer } from 'react'
import { thoughtsReducer } from '../reducer'
import type { Thought } from '../types'

const STORAGE_KEY = 'unload:thoughts'

function loadThoughts(): Thought[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    const parsed: unknown = JSON.parse(stored)
    return Array.isArray(parsed) ? (parsed as Thought[]) : []
  } catch {
    return []
  }
}

export function useThoughts() {
  const [thoughts, dispatch] = useReducer(thoughtsReducer, undefined, loadThoughts)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(thoughts))
    } catch {
      // Storage can be full or blocked (private mode). The app still works without it.
    }
  }, [thoughts])

  return { thoughts, dispatch }
}