// Lists every placeholder still waiting in src/content/story.ts.  Run: npm run content
import { readFileSync } from 'node:fs'

const file = new URL('../src/content/story.ts', import.meta.url)
const left = readFileSync(file, 'utf8')
  .split(/\r?\n/)
  .map((text, i) => ({ line: i + 1, hit: text.match(/['"`](\[ADD [^\]]+\])/)?.[1] }))
  .filter((x) => x.hit)

if (!left.length) console.log('All placeholders are filled in. Ready to send.')
else {
  console.log(`${left.length} placeholders left in src/content/story.ts:\n`)
  for (const x of left) console.log(`  line ${String(x.line).padStart(3)}  ${x.hit}`)
}
