# What if we never met?

A small interactive story for two years of friendship. React, TypeScript, Vite. No backend, accounts or API keys.

## Make it yours

Everything you can read on the site is in **`src/content/story.ts`**. Replace anything that looks like `[ADD ...]`, brackets included.
Placeholders never appear on the site, so you can fill in as many or as few as you like. To list the ones left:

    npm run content

| What | Where in `story.ts` | Until you fill it in |
| --- | --- | --- |
| Names | `names` | The chat is titled "The chat" |
| Real messages and jokes | `chat.opening`, `chat.middle`, `chat.ending` | Wordless bubbles |
| Milestones (add, delete, reorder) | `timeline.milestones` | A general line |
| Quiz questions (up to 3) | `quiz.custom` | A joke English test |
| The letter | `letter.paragraphs` | Your draft |
| Greeting and signature | `letter.greeting`, `letter.signature` | Hidden |
| Music | `music`, with the file in `public/` | No music button |

In the chat, `from: 'me'` is you (left) and `from: 'friend'` is her (right).
If your text contains an apostrophe, use double quotes: `"It's us"`.
The preview-card text people see in a chat app is in `index.html` (`og:title`, `og:description`).

## Run it on Windows

Install [Node.js](https://nodejs.org) 22 or newer, open PowerShell in this folder, then:

    npm install
    npm run dev

Open http://localhost:5173. Saved changes appear right away.
To try it on your phone over the same Wi-Fi, run `npm run dev -- --host` and open the "Network" address it prints.

Check it before publishing: `npm run build`

## Publish it

### Recommended: private GitHub repository + Vercel

Your letter stays out of public search on GitHub, and every later push updates the site.

1. Create an empty **private** repository at https://github.com/new
2. In this folder:

       git init -b main
       git add .
       git commit -m "Our story"
       git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
       git push -u origin main

3. At https://vercel.com/new sign in with GitHub, import the repository and press **Deploy**. Vercel detects Vite by itself.
4. Copy the `https://....vercel.app` address. That is the link to send. Open it on your own phone first.

### Alternative: GitHub Pages

On a free account the repository must be **public**, so anyone can read the letter in it.

1. Push as above. In the repository: **Settings > Pages > Source: GitHub Actions**.
2. **Actions > Publish to GitHub Pages > Run workflow**. Repeat after each change.
3. The link is `https://YOUR-NAME.github.io/YOUR-REPO/`

Either way, anyone who has the link can open the site. It asks search engines not to list it, but it has no password.
