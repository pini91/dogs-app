
// import { ReactNode } from 'react'

interface Props {
    pics: string[]; // Array of image URLs
    isCarouselVisible:boolean;
}

const Carousel = ({pics, isCarouselVisible}:Props) => {
  
  // Don't render carousel if theres no images
//   if (!pics || pics.length === 0) {
//     return (
//       <div className="text-center mt-4">
//         <p>No images to display. Please select a dog breed.</p>
//       </div>
//     );
//   }

  return (
    <div id="carouselExampleInterval" className={isCarouselVisible?"carousel slide rounded mx-auto d-block img-fluid img-thumbnail col-md-7 h-10":"d-none"} data-bs-ride="carousel">
        <div className="carousel-inner">
            {pics.map((picUrl, index) => (
                <div 
                    key={index} 
                    className={`carousel-item ${index === 0 ? "active" : ""}`} 
                    data-bs-interval="3000"
                >
                    <img src={picUrl} className="d-block w-100" alt={`Dog ${index + 1}`} />
                </div>
            ))}
        </div>
        <button className="carousel-control-prev " type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev" >
            <span className="carousel-control-prev-icon" aria-hidden="true" ></span>
            <span className="visually-hidden ">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
        </button>
    </div>
  )
}

export default Carousel
