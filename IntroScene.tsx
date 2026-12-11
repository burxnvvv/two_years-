import { story } from '../content/story'
import { useSky } from '../lib/sky'

export function IntroScene({ onNext }: { onNext: () => void }) {
  const { title, subtitle, button } = story.intro
  useSky({ sep: 0.36, y: 0.2, stars: 200, trail: 0.35 })
  return (
    <section className="scene intro">
      <h1 className="title" aria-label={title}>
        {title.split(' ').map((word, i) => (
          <span key={i} aria-hidden="true" className="title-word" style={{ animationDelay: `${0.5 + i * 0.32}s` }}>
            {word}{' '}
          </span>
        ))}
      </h1>
      <div className="intro-foot">
        <p className="lede">{subtitle}</p>
        <button className="btn" onClick={onNext}>{button}</button>
      </div>
    </section>
  )
}
