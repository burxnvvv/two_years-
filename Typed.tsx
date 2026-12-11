/** Text being typed. Untyped letters keep their space, and screen readers get the whole line. */
export function Typed({ text, count }: { text: string; count: number }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        {count < text.length && <span className="caret" />}
        <span className="untyped">{text.slice(count)}</span>
      </span>
    </>
  )
}
