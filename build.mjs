import { cp, readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'

const requireAtlas = createRequire(resolve('atlas/package.json'))
const { build } = await import(requireAtlas.resolve('vite'))
const marker = '<main className="main" id="main">'
const source = await readFile('atlas/src/App.tsx', 'utf8')
if (!source.includes(marker)) throw Error('Проверьте место ссылки в App.tsx')

const link = `{route.page === "today" && (
  <a className="btn" style={{display:"flex", marginBottom:16, border:"1px solid currentColor"}}
     href={import.meta.env.BASE_URL + "practice/?profile=" + encodeURIComponent(profiles.current)}>
    IELTS Academic · Практика по 4 разделам ↗
  </a>
)}`

await build({
  root: resolve('atlas'),
  build: { outDir: resolve('dist'), emptyOutDir: true },
  plugins: [{
    name: 'academic-navigation',
    enforce: 'pre',
    transform(code, id) {
      if (id === resolve('atlas/src/App.tsx')) return code.replace(marker, marker + link)
    }
  }]
})
await cp('practice', 'dist/practice', { recursive: true })
