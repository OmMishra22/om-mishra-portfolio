// Usage: npm run set-domain -- https://your-domain.com
// Replaces the placeholder domain in every file that needs the real URL.
import { readFileSync, writeFileSync } from 'node:fs'

const arg = process.argv[2]
if (!arg || !/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(arg)) {
  console.error('Pass your site URL without a trailing slash, for example: npm run set-domain -- https://om-mishra.vercel.app')
  process.exit(1)
}
const files = ['index.html', 'public/sitemap.xml', 'public/robots.txt', 'src/data/profile.ts']
for (const f of files) {
  const before = readFileSync(f, 'utf8')
  const after = before.replaceAll('https://YOUR-DOMAIN.example', arg)
  writeFileSync(f, after)
  console.log(`${f}: ${before === after ? 'no placeholder found' : 'updated'}`)
}
