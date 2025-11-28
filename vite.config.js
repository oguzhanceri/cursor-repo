// vite.config.js
import fs from 'fs'
import path, { resolve } from 'path'
import { fileURLToPath } from 'url'
import { readdirSync } from 'fs'
import handlebars from 'vite-plugin-handlebars'
import helpers from '@webtaya/handlebars-config'

/* Paths ----------------------------------------------------------- */
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = resolve(__dirname, 'src')
const dataDir = resolve(__dirname, 'src/data')
const componentsDir = resolve(__dirname, 'src/components')

/* Utils ----------------------------------------------------------- */
const toPosix = p => p.replace(/\\/g, '/')
const normalize = p => toPosix(p).toLowerCase()
const debounce = (fn, ms = 80) => {
   let t = null
   return (...args) => {
      clearTimeout(t)
      t = setTimeout(() => fn(...args), ms)
   }
}
const pathSegmentsFromFile = (absFile, baseDir) =>
   toPosix(path.relative(baseDir, absFile))
      .replace(/\.json$/i, '')
      .split('/')
      .filter(Boolean)

const setDeep = (obj, segs, value) => {
   let cur = obj
   for (let i = 0; i < segs.length - 1; i++) {
      const s = segs[i]
      if (typeof cur[s] !== 'object' || cur[s] === null) cur[s] = {}
      cur = cur[s]
   }
   cur[segs[segs.length - 1]] = value
}
const deleteDeep = (obj, segs) => {
   let cur = obj
   for (let i = 0; i < segs.length - 1; i++) {
      const s = segs[i]
      if (typeof cur[s] !== 'object' || cur[s] === null) return
      cur = cur[s]
   }
   delete cur[segs[segs.length - 1]]
}
const deleteDeepDir = (obj, dirSegs) => {
   let cur = obj
   for (let i = 0; i < dirSegs.length - 1; i++) {
      const s = dirSegs[i]
      if (typeof cur[s] !== 'object' || cur[s] === null) return
      cur = cur[s]
   }
   delete cur[dirSegs[dirSegs.length - 1]]
}

/* JSON loader ----------------------------------------------------- */
const contextData = Object.create(null)
function loadJsonRecursively(dir, contextRef) {
   if (!fs.existsSync(dir)) return
   const entries = fs.readdirSync(dir, { withFileTypes: true })
   for (const entry of entries) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
         loadJsonRecursively(full, contextRef)
      } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.json')) {
         try {
            const segs = pathSegmentsFromFile(full, dataDir)
            const data = JSON.parse(fs.readFileSync(full, 'utf-8'))
            setDeep(contextRef, segs, data)
         } catch (err) {
            console.error(`[JSON Load Error] ${full}: ${err.message}`)
         }
      }
   }
}
loadJsonRecursively(dataDir, contextData)

/* Entrypoints ----------------------------------------------------- */
const input = {}
const htmlFiles = readdirSync(rootDir).filter(f => f.endsWith('.html'))
htmlFiles.forEach(file => {
   const name = file.replace('.html', '')
   input[name] = resolve(rootDir, file)
})
input['style'] = resolve(rootDir, 'style/style.css')

/* Safe JSON read (handles empty/atomic saves) --------------------- */
function safeReadJson(file) {
   try {
      const raw = fs.readFileSync(file, 'utf-8')
      if (!raw.trim()) return { ok: true, value: {} } // treat empty as {}
      return { ok: true, value: JSON.parse(raw) }
   } catch (err) {
      return { ok: false, error: err }
   }
}

/* Unified HMR (HTML + HBS + JSON) — root safe -------------------------------- */
// Watches:
// - src/*.html  + src/**\/*.html
// - src/components/**\/*.{hbs,handlebars,html}
// - src/data/*.json + src/data/**\/*.json
function unifiedHmrPlugin({ dataDir, componentsDir, rootDir, contextRef }) {
   const toPosix = p => p.replace(/\\/g, '/')
   const normalize = p => toPosix(p).toLowerCase()

   const baseData = toPosix(dataDir)
   const baseComps = toPosix(componentsDir)
   const baseRoot = toPosix(rootDir)

   const baseDataN = normalize(baseData)
   const baseCompsN = normalize(baseComps)
   const baseRootN = normalize(baseRoot)

   const watchTargets = [
      // HTML
      `${baseRoot}/*.html`,
      `${baseRoot}/**/*.html`,
      baseRoot,
      // Components
      `${baseComps}/**/*.{hbs,handlebars,html}`,
      baseComps,
      // JSON
      `${baseData}/*.json`,
      `${baseData}/**/*.json`,
      baseData,
   ]

   const isJsonUnderData = file => {
      const f = normalize(file)
      return f.startsWith(baseDataN + '/') && f.endsWith('.json')
   }

   const isTpl = file => {
      const f = normalize(file)
      if (f.startsWith(baseCompsN + '/')) {
         const ext = f.slice(f.lastIndexOf('.'))
         return ['.hbs', '.handlebars', '.html'].includes(ext)
      }
      if (f.startsWith(baseRootN + '/') && f.endsWith('.html')) return true
      return false
   }

   const safeReadJson = file => {
      try {
         const raw = fs.readFileSync(file, 'utf-8')
         if (!raw.trim()) return { ok: true, value: {} }
         return { ok: true, value: JSON.parse(raw) }
      } catch (err) {
         return { ok: false, error: err }
      }
   }

   const pathSegmentsFromFile = (absFile, baseDir) =>
      toPosix(path.relative(baseDir, absFile))
         .replace(/\.json$/i, '')
         .split('/')
         .filter(Boolean)

   const setDeep = (obj, segs, value) => {
      let cur = obj
      for (let i = 0; i < segs.length - 1; i++) {
         const s = segs[i]
         if (typeof cur[s] !== 'object' || cur[s] === null) cur[s] = {}
         cur = cur[s]
      }
      cur[segs[segs.length - 1]] = value
   }
   const deleteDeep = (obj, segs) => {
      let cur = obj
      for (let i = 0; i < segs.length - 1; i++) {
         const s = segs[i]
         if (typeof cur[s] !== 'object' || cur[s] === null) return
         cur = cur[s]
      }
      delete cur[segs[segs.length - 1]]
   }
   const deleteDeepDir = (obj, dirSegs) => {
      let cur = obj
      for (let i = 0; i < dirSegs.length - 1; i++) {
         const s = dirSegs[i]
         if (typeof cur[s] !== 'object' || cur[s] === null) return
         cur = cur[s]
      }
      delete cur[dirSegs[dirSegs.length - 1]]
   }

   return {
      name: 'unified-hmr',
      configureServer(server) {
         const { watcher, ws } = server

         watchTargets.forEach(t => watcher.add(t))

         const reload = ((ms = 60) => {
            let t = null
            return (p = '/') => {
               clearTimeout(t)
               t = setTimeout(() => ws.send({ type: 'full-reload', path: p }), ms)
            }
         })()

         const upsertJson = (file, kind) => {
            if (!isJsonUnderData(file)) return
            const segs = pathSegmentsFromFile(file, dataDir)
            const res = safeReadJson(file)
            if (res.ok) {
               setDeep(contextRef, segs, res.value)
               console.log(`[JSON ${kind}] ${segs.join('/')}`)
            } else {
               console.warn(`[JSON Parse Error] ${toPosix(file)}: ${res.error.message} — keeping previous value`)
            }
            reload()
         }

         const removeJson = file => {
            if (!isJsonUnderData(file)) return
            const segs = pathSegmentsFromFile(file, dataDir)
            deleteDeep(contextRef, segs)
            console.log(`[JSON Removed] ${segs.join('/')}`)
            reload()
         }

         const addDirJson = dir => {
            const d = normalize(dir)
            if (!d.startsWith(baseDataN + '/')) return
            console.log(`[JSON Dir Added] ${path.relative(dataDir, dir)}`)
            const entries = fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }) : []
            for (const e of entries) {
               const full = path.join(dir, e.name)
               if (e.isDirectory()) {
                  addDirJson(full)
               } else if (e.isFile() && e.name.toLowerCase().endsWith('.json')) {
                  upsertJson(full, 'Added')
               }
            }
            reload()
         }

         const unlinkDirJson = dir => {
            const d = normalize(dir)
            if (!d.startsWith(baseDataN + '/')) return
            const segs = toPosix(path.relative(dataDir, dir)).split('/').filter(Boolean)
            deleteDeepDir(contextRef, segs)
            console.log(`[JSON Dir Removed] ${path.relative(dataDir, dir)}`)
            reload()
         }

         const onTplTouch = (file, evt) => {
            if (!isTpl(file)) return
            console.log(`[TPL ${evt}] ${path.relative(process.cwd(), file)}`)
            reload()
         }

         watcher.on('add', file => {
            if (isJsonUnderData(file)) upsertJson(file, 'Added')
            if (isTpl(file)) onTplTouch(file, 'Added')
         })
         watcher.on('change', file => {
            if (isJsonUnderData(file)) upsertJson(file, 'Updated')
            if (isTpl(file)) onTplTouch(file, 'Changed')
         })
         watcher.on('unlink', file => {
            if (isJsonUnderData(file)) removeJson(file)
            if (isTpl(file)) onTplTouch(file, 'Removed')
         })
         watcher.on('addDir', addDirJson)
         watcher.on('unlinkDir', unlinkDirJson)

         watcher.on('all', (evt, filePath) => {
            const f = toPosix(filePath)
            const fN = normalize(filePath)
            const interesting = fN.startsWith(baseDataN + '/') || fN.startsWith(baseCompsN + '/') || (fN.startsWith(baseRootN + '/') && f.endsWith('.html'))
            if (interesting) console.log(`[watcher:${evt}] ${f}`)
         })

         try {
            const fw = fs.watch(dataDir, { recursive: false }, (eventType, fname) => {
               if (!fname || !fname.toLowerCase().endsWith('.json')) return
               const abs = path.join(dataDir, fname)
               if (fs.existsSync(abs)) {
                  upsertJson(abs, 'Added*')
               } else {
                  removeJson(abs)
               }
            })
            server.httpServer?.on('close', () => fw.close())
         } catch (err) {
            console.warn(`[fallback fs.watch] disabled: ${err?.message ?? err}`)
         }
      },
   }
}

/* Export ---------------------------------------------------------- */
export default {
   base: './',
   root: 'src',
   publicDir: 'public',
   build: {
      outDir: '../dist',
      rollupOptions: {
         input,
         output: {
            chunkFileNames: 'assets/script/[name].js',
            entryFileNames: 'assets/script/[name].js',
            assetFileNames: ({ name }) => {
               if (/\.css$/i.test(name ?? '')) return 'assets/style/[name][extname]'
               return 'assets/[name][extname]'
            },
         },
      },
   },
   plugins: [
      handlebars({
         context: () => ({ ...contextData }),
         compileOptions: { preventIndent: true },
         partialDirectory: componentsDir,
         helpers,
      }),
      unifiedHmrPlugin({
         dataDir,
         componentsDir,
         rootDir,
         contextRef: contextData,
      }),
   ],
}
