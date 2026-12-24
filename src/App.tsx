import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app">
      <h1>React + TypeScript + Vite</h1>
      <p className="app__description">
        A clean, minimal starter scaffold with strict TypeScript and Vite.
      </p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Count: {count}
      </button>
    </main>
  )
}

export default App
