import type { Bucket, Thought } from './types'

export type Action =
  | { type: 'add'; thought: Thought }
  | { type: 'remove'; id: string }
  | { type: 'sort'; id: string; bucket: Bucket }
  | { type: 'unsort'; id: string }

export function thoughtsReducer(state: Thought[], action: Action): Thought[] {
  switch (action.type) {
    case 'add':
      return [action.thought, ...state]

    case 'remove':
      return state.filter((t) => t.id !== action.id)

    case 'sort':
      return state.map((t) =>
        t.id === action.id ? { ...t, bucket: action.bucket } : t
      )

    case 'unsort':
      return state.map((t) =>
        t.id === action.id ? { ...t, bucket: null } : t
      )
  }
}