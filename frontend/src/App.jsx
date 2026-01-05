import { useState } from 'react'
import './App.css'
import StudentMentalHealthML from './components/StudentMentalHealthML'

function App() {
  const [count, setCount] = useState(0)

  return (
    <StudentMentalHealthML />
  )
}

export default App
