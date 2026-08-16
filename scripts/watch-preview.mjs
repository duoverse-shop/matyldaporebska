import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { watch } from 'chokidar'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const debounceMs = 1200

let timer = null
let publishing = false
let queued = false

function publishPreview() {
  if (publishing) {
    queued = true
    return
  }

  publishing = true
  console.log('Publishing preview…')

  const child = spawn('npm', ['run', 'publish:preview'], {
    cwd: projectRoot,
    stdio: 'inherit',
    env: process.env,
  })

  child.on('exit', (code) => {
    publishing = false
    if (code === 0) {
      console.log('Preview updated.')
    } else {
      console.error(`Preview publish failed (${code}).`)
    }

    if (queued) {
      queued = false
      publishPreview()
    }
  })
}

function schedulePublish() {
  if (timer) {
    clearTimeout(timer)
  }

  timer = setTimeout(publishPreview, debounceMs)
}

const watcher = watch(['content', 'src', 'public', 'astro.config.mjs'], {
  cwd: projectRoot,
  ignored: ['**/node_modules/**', '**/dist/**', '**/.astro/**'],
  ignoreInitial: true,
})

watcher.on('all', (eventName, filePath) => {
  console.log(`${eventName} ${filePath}`)
  schedulePublish()
})

console.log('Watching content/, src/, and public/ → preview bucket.')
