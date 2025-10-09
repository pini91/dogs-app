import dogImage from '../assets/dogs.jpg';

function DogImage() {
  return <img src={dogImage} alt="Dog" className='rounded mx-auto d-block img-fluid img-thumbnail col-md-7' max-width/>;
}

export default DogImage