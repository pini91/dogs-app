import { useEffect, useState } from 'react';
import './App.css';
import DogImage from './components/DogImage';
import DropDown from './components/DropDown';
import Carousel from './components/Carousel';

function App() {
  const [breeds, setBreeds] = useState<string[]>([]);
  const [visibility, setVisibility] = useState(false);
  const [dogImages, setDogImages] = useState<string[]>([]);
  const [selectedBreed, setSelectedBreed] = useState<string>('');
  const [isImgVisible, setIsImgVisible] = useState<boolean>(true);
  const [isCarouselVisible, setCarouselVisible] = useState<boolean>(false);

  useEffect(() => {
    fetch('https://dog.ceo/api/breeds/list')
      .then(res => res.json())
      .then(data => setBreeds(data.message))
      .catch(err => console.log(err));
  }, []);

  const handleBreedClick = (breedName: string) => {
    setCarouselVisible(true);
    setSelectedBreed(breedName);
    setVisibility(false);
    setIsImgVisible(false);

    fetch(`https://dog.ceo/api/breed/${breedName}/images/random/40`)
      .then(res => res.json())
      .then(data => setDogImages(data.message))
      .catch(err => console.log(`Error fetching images: ${err}`));
  };

  const handleReset = () => {
    setSelectedBreed('');
    setDogImages([]);
    setCarouselVisible(false);
    setIsImgVisible(true);
    setVisibility(false);
  };

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1 className="app-title">Dog Breeds</h1>
        <p className="app-subtitle">Find the perfect dog for you</p>
        {selectedBreed && (
          <span className="breed-badge">
            Viewing: <strong>{selectedBreed}</strong>&nbsp;&middot;&nbsp;{dogImages.length} photos
          </span>
        )}
      </header>

      <div className="controls-bar">
        <DropDown
          isVisible={visibility}
          onClick={() => {
            setVisibility(true);
            setIsImgVisible(false);
          }}
          onClose={() => setVisibility(false)}
        >
          {breeds.map(breed => (
            <li
              key={breed}
              className="breed-item"
              onClick={() => handleBreedClick(breed)}
            >
              {breed}
            </li>
          ))}
        </DropDown>

        {selectedBreed && (
          <button className="btn-reset" onClick={handleReset}>
            Reset
          </button>
        )}
      </div>

      <DogImage isImgVisible={isImgVisible} />
      <Carousel pics={dogImages} isCarouselVisible={isCarouselVisible} />
    </div>
  );
}

export default App;

