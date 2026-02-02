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
    <main class="container">
      <hgroup>
        <h1>Lambda Fullstack App</h1>
        <p>Running on Lambda via Hono (Reserved Concurrency: 1)</p>
      </hgroup>
      <article>
        <header>Instance Counter</header>
        <p>
          <strong>{count.value ?? 'loading...'}</strong>
        </p>
        <button onClick={increment}>Increment</button>
      </article>
    </main>
  )
}
