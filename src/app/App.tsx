import { useState } from 'react'
import { PracticePreview } from '../practice/react/preview'
import './App.css'

function App() {
  const [showReferences, setShowReferences] = useState(false)
  return (
    <main id="center">
      <h1>Live Code Prep</h1>
      <p>
        Practice lives in <code>src/practice</code>.
      </p>
      <p>Start with <code>src/practice/README.md</code> and choose one exercise.</p>
      <p>Read the contract, implement the starter, then run its focused practice check.</p>
      <button type="button" onClick={() => setShowReferences((value) => !value)}>
        {showReferences ? 'Hide solved React preview' : 'Show solved React preview'}
      </button>
      {showReferences && <PracticePreview />}
    </main>
  )
}

export default App
