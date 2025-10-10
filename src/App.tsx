import {useEffect, useState } from 'react';
import './App.css'
import DogImage from './components/DogImage';
import DropDown from './components/DropDown';



function App() {
  const [breeds, setBreeds] = useState<string[]>([]);

  const [visibility, setVisibility] = useState(false)

  useEffect(()=>{
    fetch("https://dog.ceo/api/breeds/list")
      .then(res => res.json())
      .then(data => setBreeds(data.message))
      .catch(err => console.log(err));
  }, []);

  return (
    <>
      <div className='App'>
        <h1 className='text-center mt-4'>Breed list</h1>
        <h4 className='text-center mt-4'>Find the perfect dog for you</h4>
      </div>
      <DropDown 
        isVisible={visibility}
        onClick={() => setVisibility(true)}
        onClose={() => setVisibility(false)}
      >
        {breeds.map(breed => (
          <li key={breed}>
            <a className='dropdown-item'>{breed}</a>
          </li>
        ))}
      </DropDown>
      <DogImage />
    </>
  )
}

export default App

