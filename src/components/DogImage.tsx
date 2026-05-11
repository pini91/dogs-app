import dogImage from '../assets/many-dogs.jpg';

interface Props {
  isImgVisible: boolean;
}

function DogImage({ isImgVisible }: Props) {
  if (!isImgVisible) return null;
  return <img src={dogImage} alt="Dogs" className="main-dog-image" />;
}

export default DogImage;