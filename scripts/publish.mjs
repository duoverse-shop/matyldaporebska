import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const envFilePath = path.join(projectRoot, '.env')

if (existsSync(envFilePath)) {
  const envFile = await import('node:fs/promises').then((fs) => fs.readFile(envFilePath, 'utf8'))

  for (const line of envFile.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#') || !trimmed.includes('=')) {
      continue
    }

    const separatorIndex = trimmed.indexOf('=')
    const key = trimmed.slice(0, separatorIndex)
    const value = trimmed.slice(separatorIndex + 1)
    if (!(key in process.env)) {
      process.env[key] = value
    }
  }
}

const target = process.argv[2]

if (target !== 'preview' && target !== 'prod') {
  console.error('Usage: node scripts/publish.mjs <preview|prod>')
  process.exit(1)
}

const distDirectory = path.join(projectRoot, 'dist')

if (!existsSync(distDirectory)) {
  console.error('Missing dist/. Run astro build first.')
  process.exit(1)
}

const bucket =
  target === 'preview' ? process.env.AWS_S3_BUCKET_PREVIEW : process.env.AWS_S3_BUCKET_PROD
const region = process.env.AWS_REGION ?? 'eu-central-1'
const distributionId =
  target === 'preview'
    ? process.env.AWS_CLOUDFRONT_DISTRIBUTION_ID_PREVIEW
    : process.env.AWS_CLOUDFRONT_DISTRIBUTION_ID_PROD

if (!bucket) {
  console.error(`Missing S3 bucket for ${target}. Copy .env.example to .env and fill it in.`)
  process.exit(1)
}

const cacheControl =
  target === 'preview'
    ? 'public, max-age=0, must-revalidate'
    : 'public, max-age=60, must-revalidate'

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: 'inherit', cwd: projectRoot })
    child.on('exit', (code) => {
      if (code === 0) {
        resolve(undefined)
      } else {
        reject(new Error(`${command} ${args.join(' ')} exited with ${code}`))
      }
    })
  })
}

await run('aws', [
  's3',
  'sync',
  distDirectory,
  `s3://${bucket}`,
  '--delete',
  '--region',
  region,
  '--cache-control',
  cacheControl,
])

if (target === 'prod') {
  if (!distributionId) {
    console.error('Missing AWS_CLOUDFRONT_DISTRIBUTION_ID_PROD. Refusing to promote without invalidation.')
    process.exit(1)
  }

  await run('aws', [
    'cloudfront',
    'create-invalidation',
    '--distribution-id',
    distributionId,
    '--paths',
    '/*',
  ])
}
