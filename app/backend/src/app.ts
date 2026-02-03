import { Hono } from 'hono'

const app = new Hono()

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

export { app }
