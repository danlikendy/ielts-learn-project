import { cp, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'

const requireAtlas = createRequire(resolve('atlas/package.json'))
const { build } = requireAtlas('vite')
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

// Practice has its own HTML entry point and unversioned scripts.
const worker = await readFile('dist/sw.js','utf8')
const guard = 'if (url.origin !== location.origin) return;'
if (!worker.includes(guard)) throw Error('Проверьте обработчик fetch в Word Atlas')
await writeFile('dist/sw.js', worker.replace(guard, guard +
  '\n  if (url.href.startsWith(new URL("practice/", self.registration.scope).href)) return;'))
