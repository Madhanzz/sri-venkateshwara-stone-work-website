// import { useEffect, useState } from "react";

// const slides = [
//   "/images/home/slide-1.jpg",
//   "/images/home/slide-2.jpg",
//   "/images/home/slide-3.jpeg",
//   "/images/home/slide-4.jpeg",
//   "/images/home/slide-5.jpeg",
//   "/images/home/slide-6.jpg",
//   "/images/home/slide-7.jpeg",
//   "/images/home/slide-8.jpg",
//   "/images/home/slide-9.jpeg",
// ];

// function HeroCarousel() {
//   const [activeSlide, setActiveSlide] = useState(0);

//   useEffect(() => {
//     const timer = window.setInterval(() => {
//       setActiveSlide((current) => (current + 1) % slides.length);
//     }, 4500);

//     return () => window.clearInterval(timer);
//   }, []);

//   function showPrevious() {
//     setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
//   }

//   function showNext() {
//     setActiveSlide((current) => (current + 1) % slides.length);
//   }

//   return (
//     <div className="hero-image hero-carousel">
//       <div
//         className="hero-carousel-track"
//         style={{ transform: `translateX(-${activeSlide * 100}%)` }}
//       >
//         {slides.map((image, index) => (
//           <div className="hero-carousel-slide" key={image}>
//             <img
//               src={image}
//               alt={`Sri Venkateshwara stonework, photo ${index + 1}`}
//             />
//           </div>
//         ))}
//       </div>


//       <div className="round-seal">
//         NATURAL
//         <br />
//         STONE
//         <br />
//         <b>✳</b>
//       </div>

//       <div className="image-caption">
//   <span>Built to belong</span>
// </div>
//     </div>
//   );
// }

// export default HeroCarousel;

import { useEffect, useState } from "react";

const slides = [
  "/images/home/slide-1.jpeg",
  "/images/home/slide-2.jpeg",
  "/images/home/slide-3.jpeg",
  "/images/home/slide-4.jpeg",
  "/images/home/slide-5.jpeg",
  "/images/home/slide-6.jpeg",
  "/images/home/slide-7.jpeg",
  "/images/home/slide-8.jpeg",
  "/images/home/slide-9.jpeg",
];

function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="hero-image hero-carousel">
      {slides.map((image, index) => (
        <img
          className={
            index === activeSlide
              ? "hero-carousel-image active"
              : "hero-carousel-image"
          }
         
          src={image}
          alt={
            index === activeSlide
              ? `Sri Venkateshwara stonework, photo ${index + 1}`
              : ""
          }
          aria-hidden={index !== activeSlide}
          key={image}
        />
      ))}

      <div className="round-seal">
        NATURAL
        <br />
        STONE
        <br />
        <b>✳</b>
      </div>

      <div className="image-caption">
        <span>Built to belong</span>
      </div>
    </div>
  );
}

export default HeroCarousel;