import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [countToSet, setCountToSet] = useState(0)

  return (
    <div className='app-container'>
      <h1>Counter is {count}</h1>
      <div className='card'>Count is {count}</div>

      <div className='button-row'>
        <button onClick={() => setCount(count + 1)}>Increase</button>
        <button onClick={() => setCount((current) => Math.max(current - 1, 0))}>Decrease</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>

      <div className='input-row'>
        <input
          value={countToSet}
          type='number'
          onChange={(e) => setCountToSet(Number(e.target.value))}
         
        />
        <button onClick={() => { setCount(countToSet); setCountToSet(0) }}>
          Set to {countToSet}
        </button>
      </div>
    </div>
  )
}

export default App
