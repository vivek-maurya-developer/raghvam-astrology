import { useEffect, useState } from "react";
import "./carousel.css";
import One from "../../assets/Images/carousel/One.jpg";
import Two from "../../assets/Images/carousel/Two.jpg";
import Three from "../../assets/Images/carousel/Three.jpg";
import Five from "../../assets/Images/carousel/Five.jpg";
import Eight from "../../assets/Images/carousel/Eight.jpg";

const banners = [
  { id: 1, img: One },
  { id: 2, img: Two },
  { id: 3, img: Three },
  { id: 4, img: Five },
  { id: 5, img: Eight },
];

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === banners.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? banners.length - 1 : prev - 1
    );
  };

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === banners.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel">
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {banners.map((banner) => (
          <img key={banner.id} src={banner.img} alt="banner" />
        ))}
      </div>

      {/* Controls */}
      <button className="nav prev" onClick={prevSlide}>❮</button>
      <button className="nav next" onClick={nextSlide}>❯</button>

      {/* Dots */}
      <div className="dots">
        {banners.map((_, index) => (
          <span
            key={index}
            className={currentIndex === index ? "dot active" : "dot"}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
    </div>
  );
}

export default Carousel;
