import {useEffect, useState } from 'react';
import './App.css'
import DogImage from './components/DogImage';
import DropDown from './components/DropDown';
import Carousel from './components/Carousel';



function App() {
  const [breeds, setBreeds] = useState<string[]>([]);
  const [visibility, setVisibility] = useState(false);
  const [dogImages, setDogImages] = useState<string[]>([]);
  const [selectedBreed, setSelectedBreed] = useState<string>('');
  const [isImgVisible, setIsImgVisible] =useState<boolean>(true)
  const [isCarouselVisible, setCarouselVisible] = useState<boolean>(false)

  useEffect(()=>{
    fetch("https://dog.ceo/api/breeds/list")
      .then(res => res.json())
      .then(data => setBreeds(data.message)) //I get an array with imgs
      .catch(err => console.log(err));
  }, []);

  // Function to handle breed click
  const handleBreedClick = (breedName: string) => {
    setCarouselVisible(true)
    setSelectedBreed(breedName);
    setVisibility(false); // Close dropdown after selection
    setIsImgVisible(false);//Close the main img when open dropdown
    
    
    // Fetch images for the selected breed
    fetch(`https://dog.ceo/api/breed/${breedName}/images/random/40`)
      .then(res => res.json())
      .then(data => {
        setDogImages(data.message);
        console.log(`Fetched ${data.message.length} images for ${breedName}`);
      })
      .catch(err => console.log(`Error fetching images: ${err}`));
  };

  return (
    <>
      <div className='App'>
        <h1 className='text-center mt-4'>Breed list</h1>
        <h4 className='text-center mt-4'>Find the perfect dog for you</h4>
        {selectedBreed && (
          <h5 className='text-center mt-4'>
            Selected: <strong className="text-uppercase">{selectedBreed}</strong> ({dogImages.length} images loaded)
          </h5>
        )}
      </div>
      <DropDown 
        isVisible={visibility}
        onClick={() => {
          setVisibility(true);
          setIsImgVisible(false); // Hide image when dropdown opens
        }}
        onClose={() => {
          setVisibility(false) 
          // setIsImgVisible(true)
          // setCarouselVisible(false)
        }}   
      >
        {breeds.map(breed => (
          <li key={breed}>
            <a 
              className='dropdown-item' 
              onClick={() => {
                handleBreedClick(breed)
              }}
              style={{ cursor: 'pointer' }}
            >
              {breed}
            </a>
          </li>
        ))}
      </DropDown>
      <DogImage isImgVisible={isImgVisible} />
      <Carousel pics={dogImages} isCarouselVisible={isCarouselVisible}/>

    </>
  )
}

export default App

