import { signal } from '@preact/signals'

const count = signal<number | null>(null)

async function fetchCount() {
  const res = await fetch('/api/counter')
  const data = await res.json()
  count.value = data.count
}

async function increment() {
  const res = await fetch('/api/counter', { method: 'POST' })
  const data = await res.json()
  count.value = data.count
}

// Fetch initial count on load
fetchCount()

export function App() {
  return (
    <div>
      <h1>Lambda Fullstack App</h1>
      <p>Running on Lambda via Hono (Reserved Concurrency: 1)</p>
      <div>
        <p>Instance Counter: {count.value ?? 'loading...'}</p>
        <button onClick={increment}>Increment</button>
      </div>
    </div>
  )
}
