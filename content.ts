import { story, type Question } from '../content/story'

/** A placeholder looks like "[ADD ...]". Empty text counts as missing too. */
export const isFilled = (text: string) => text.trim() !== '' && !/^\s*\[ADD\b[\s\S]*\]\s*$/.test(text)

export const filledOr = (text: string, fallback: string) => (isFilled(text) ? text : fallback)

const usable = (q: Question): Question | null => {
  if (!isFilled(q.prompt)) return null
  const right = q.correct === null ? null : q.options[q.correct]
  // A question whose right answer is still a placeholder cannot be won.
  if (right !== null && (right === undefined || !isFilled(right))) return null
  const options = q.options.filter(isFilled)
  if (options.length < 2) return null
  return { ...q, options, correct: right === null ? null : options.indexOf(right) }
}

export function getQuestions(): Question[] {
  const own = story.quiz.custom.map(usable).filter((q): q is Question => q !== null)
  return (own.length ? own : story.quiz.generic).slice(0, 3)
}
