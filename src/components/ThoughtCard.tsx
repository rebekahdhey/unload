import type { Thought } from "../types";

interface ThoughtCardProps {
  thought: Thought
}

function ThoughtCard({ thought }: ThoughtCardProps) {
  return (
    <li className="rounded-2xl bg-white px-5 py-4 text-[15px] leading-7 shadow-sm ring-1 ring-black/5">
      {thought.text}
    </li>
  )
}

export default ThoughtCard