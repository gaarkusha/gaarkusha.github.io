// Carousel.jsx
import { useState, useRef } from "react";
import styles from "./Carousel.module.css";
import photo1 from "./assets/pick3.jpg";
import photo2 from "./assets/pick4.jpg";
import photo3 from "./assets/pick5.jpg";
import photo4 from "./assets/pick6.jpg";

const images = [photo1, photo2, photo3, photo4];

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const carouselRef = useRef(null);

  // Кнопки навигации
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    scrollToIndex(currentIndex + 1);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    scrollToIndex(currentIndex - 1);
  };

  const scrollToIndex = (index) => {
    if (carouselRef.current) {
      const slideWidth = carouselRef.current.clientWidth;
      carouselRef.current.scrollTo({
        left: slideWidth * index,
        behavior: "smooth",
      });
    }
  };

  // Обработчики для drag/scroll
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - carouselRef.current.offsetLeft);
    setScrollLeft(carouselRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    carouselRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleScroll = () => {
    if (carouselRef.current) {
      const index = Math.round(
        carouselRef.current.scrollLeft / carouselRef.current.clientWidth
      );
      setCurrentIndex(index);
    }
  };

  return (
    <div className={styles.carouselContainer}>
      <div
        className={styles.carousel}
        ref={carouselRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onScroll={handleScroll}
      >
        {images.map((img, index) => (
          <div key={index} className={styles.slide}>
            <img src={img} alt={`Slide ${index + 1}`} />
          </div>
        ))}
      </div>

      <button className={styles.prevBtn} onClick={prevSlide}>
        ❮
      </button>
      <button className={styles.nextBtn} onClick={nextSlide}>
        ❯
      </button>

      <div className={styles.dots}>
        {images.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${
              index === currentIndex ? styles.activeDot : ""
            }`}
            onClick={() => {
              setCurrentIndex(index);
              scrollToIndex(index);
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;