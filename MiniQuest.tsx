import { Check } from 'lucide-react'
import { useState } from 'react'
import { story } from '../content/story'
import { useAudio } from '../lib/audio'
import { getQuestions } from '../lib/content'
import { useSky } from '../lib/sky'

const questions = getQuestions()

export function MiniQuest({ onNext }: { onNext: () => void }) {
  const { title, intro, start, skip, next, handIn, passed, passedNote, button } = story.quiz
  const [step, setStep] = useState(-1) // -1 is the cover, questions.length is the result
  const [picked, setPicked] = useState<number | null>(null)
  const { play } = useAudio()
  useSky({ sep: 0.3 - Math.max(0, step) * 0.07, y: 0.13, glow: 0.7, stars: 150 })

  const q = questions[step]
  const correct = q !== undefined && picked !== null && (q.correct === null || q.correct === picked)

  const advance = () => {
    play(step + 1 === questions.length ? 'chime' : 'tap')
    setPicked(null)
    setStep(step + 1)
  }
  const pick = (i: number) => {
    setPicked(i)
    play(q.correct === null || q.correct === i ? 'chime' : 'low')
  }

  const skipButton = <button className="btn ghost" onClick={onNext}>{skip}</button>

  if (step === -1)
    return (
      <section className="scene centred quest">
        <h2 className="headline">{title}</h2>
        <p className="lede">{intro}</p>
        <div className="stack"><button className="btn" onClick={advance}>{start}</button>{skipButton}</div>
      </section>
    )

  if (!q)
    return (
      <section className="scene centred quest">
        <h2 className="headline">{passed}</h2>
        <p className="lede">{passedNote}</p>
        <div className="stack"><button className="btn" onClick={onNext}>{button}</button></div>
      </section>
    )

  const score = step + (correct ? 1 : 0)
  return (
    <section className="scene quest">
      <div className="paper" key={step}>
        <div className="progress" role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={score}>
          <i style={{ transform: `scaleX(${score / questions.length})` }} />
        </div>
        <p className="count">{step + 1} of {questions.length}</p>
        <h2 className="prompt">
          {q.prompt.split(/(_{2,})/).map((part, i) =>
            part.startsWith('__') ? (
              <span key={i} className="blank" data-filled={correct}>
                {correct ? q.options[picked!] : <span className="sr-only">blank</span>}
              </span>
            ) : part,
          )}
        </h2>
        <div className="options" role="group" aria-label="Answers">
          {q.options.map((o, i) => (
            <button
              key={i}
              className="option"
              data-state={picked !== i ? undefined : correct ? 'right' : 'wrong'}
              disabled={correct}
              onClick={() => pick(i)}
            >
              {o}
              {picked === i && correct && <Check size={18} aria-hidden />}
            </button>
          ))}
        </div>
        <p className="feedback" role="status">{picked === null ? '' : correct ? q.right : q.wrong}</p>
      </div>
      <div className="stack">
        {correct && <button className="btn" onClick={advance}>{step + 1 === questions.length ? handIn : next}</button>}
        {skipButton}
      </div>
    </section>
  )
}
