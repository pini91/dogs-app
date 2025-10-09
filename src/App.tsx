// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
import './App.css'
import DogImage from './components/dogImage';



function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <div className="App">
        <h1>Breed list</h1>
        <h4>Find the perfect dog for you</h4>
      </div>
      <DogImage />
    </>
  )
}

export default App

