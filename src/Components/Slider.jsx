// import image1 from "../assest/one.jpg";
import image2 from "../assest/two.jpg";
import image1 from "../assest/one.png";
import image3 from "../assest/three.jpg";
import image4 from "../assest/four.jpg";
import { useState,useEffect } from "react";
function Slider() {
    const images = [image1, image2, image3, image4];
    
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto mt-8">
      <img src={images[index]} alt={`Slide ${index + 1}`}
        className="w-full h-64 object-cover rounded-lg"/>
        <button onClick={prevSlide}className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 text-gray-800 font-bold py-2 px-4 rounded-full">
        &#10094;</button>
        
        <button onClick={nextSlide} className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 text-gray-800 font-bold py-2 px-4 rounded-full">
        &#10095;
        </button>
        </div>
    );
}
export default Slider;