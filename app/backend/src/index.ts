import { Hono } from 'hono'
import { handle } from 'hono/aws-lambda'
import { serveStatic } from 'hono/serve-static'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const app = new Hono()

const publicDir = join(import.meta.dirname, 'public')

const staticMiddleware = serveStatic({
  root: '',
  getContent(path) {
    try {
      return readFileSync(join(publicDir, path)) as never
    } catch {
      return null
    }
  },
})

// Instance-scoped counter (persists while Lambda instance is alive)
let counter = 0

// API routes
app.get('/api/health', (c) => {
  return c.json({ status: 'ok' })
})

app.post('/api/counter', (c) => {
  counter++
  return c.json({ count: counter })
})

app.get('/api/counter', (c) => {
  return c.json({ count: counter })
})

// Static files
app.use('/assets/*', staticMiddleware)

// SPA fallback
app.get('*', (c) => {
  try {
    const html = readFileSync(join(publicDir, 'index.html'), 'utf-8')
    c.header('Content-Security-Policy', [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "connect-src 'self'",
      "img-src 'self'",
      "font-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join('; '))
    return c.html(html)
  } catch {
    return c.text('Not deployed yet', 503)
  }
})

export const handler = handle(app)
