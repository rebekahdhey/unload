export type Bucket = 'do-next' | 'later' | 'let-go'

export interface Thought {
  id: string
  text: string
  createdAt: number
  bucket: Bucket | null
}

