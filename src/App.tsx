// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
import './App.css'
import DogImage from './components/DogImage';
import DropDown from './components/DropDown';



function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <div className='App'>
        <h1 className='text-center mt-4'>Breed list</h1>
        <h4 className='text-center mt-4'>Find the perfect dog for you</h4>
      </div>
      <DropDown />
      <DogImage />
    </>
  )
}

export default App

