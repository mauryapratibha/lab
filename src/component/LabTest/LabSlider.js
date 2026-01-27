import React, { useRef } from "react";

export default function LabSlider() {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  const images = [
    "https://via.placeholder.com/400x200?text=Lab+1",
    "https://via.placeholder.com/400x200?text=Lab+2",
    "https://via.placeholder.com/400x200?text=Lab+3",
    "https://via.placeholder.com/400x200?text=Lab+4",
  ];

  return (
    <div className="position-relative mb-4">
      {/* Left Button */}
      <button
        className="btn btn-danger position-absolute top-50 start-0 translate-middle-y"
        onClick={() => scroll("left")}
        style={{ zIndex: 2 }}
      >
        ❮
      </button>

      {/* Slider Images */}
      <div
        ref={sliderRef}
        className="d-flex overflow-auto gap-3 px-5"
        style={{ scrollBehavior: "smooth" }}
      >
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Slide ${i + 1}`}
            style={{
              width: "300px",
              height: "180px",
              borderRadius: "10px",
              flexShrink: 0,
              objectFit: "cover",
            }}
          />
        ))}
      </div>

      {/* Right Button */}
      <button
        className="btn btn-danger position-absolute top-50 end-0 translate-middle-y"
        onClick={() => scroll("right")}
        style={{ zIndex: 2 }}
      >
        ❯
      </button>
    </div>
  );
}
