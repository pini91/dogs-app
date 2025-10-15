import dogImage from '../assets/many-dogs.jpg';

interface Props{
  isImgVisible: boolean;
}

function DogImage({isImgVisible}:Props) {
  return <img src={dogImage} alt="Dog" className={ isImgVisible?'rounded mx-auto d-block img-fluid img-thumbnail col-md-7':'d-none'} />;
}

export default DogImage