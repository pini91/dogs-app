
import { useEffect, useRef } from 'react';

interface Props {
  pics: string[];
  isCarouselVisible: boolean;
}

const Carousel = ({ pics, isCarouselVisible }: Props) => {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!carouselRef.current || pics.length === 0) return;
    // Dynamically import Bootstrap's Carousel to ensure autoplay starts on mount
    import('bootstrap').then(({ Carousel }) => {
      const instance = Carousel.getOrCreateInstance(carouselRef.current!, { ride: 'carousel', interval: 2000 });
      instance.cycle();
    });
  }, [pics]);

  if (!isCarouselVisible || pics.length === 0) return null;

  return (
    <div className="carousel-container">
      <div ref={carouselRef} id="carouselExampleInterval" className="carousel slide">
        <div className="carousel-inner">
          {pics.map((picUrl, index) => (
            <div
              key={index}
              className={`carousel-item ${index === 0 ? 'active' : ''}`}
            >
              <img src={picUrl} className="d-block w-100" alt={`Dog ${index + 1}`} />
            </div>
          ))}
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}

export default Carousel
