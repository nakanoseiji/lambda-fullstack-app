import { serve } from '@hono/node-server'
import { app } from './app'

const port = 3000

console.log(`Backend running at http://localhost:${port}`)
serve({ fetch: app.fetch, port })
