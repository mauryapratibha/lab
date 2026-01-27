import React from "react";
import Slider from "react-slick";
import home4 from "../assets/images/home4.avif";
import home5 from "../assets/images/home5.avif";
import home6 from "../assets/images/home6.avif";
import home7 from "../assets/images/home7.avif";
import home8 from "../assets/images/home8.avif";

export default function TrendingToday() {
  const images = [home4, home5, home6, home7, home8];

  return (
    <>
      <h4 className="fw-bold text-danger text-center mb-3 mt-4">Trending Today</h4>
      <Slider
        dots={false}
        arrows={true}
        infinite={true}
        speed={500}
        slidesToScroll={1}
        autoplay={true}
        autoplaySpeed={3000}
        variableWidth={true}
      >
        {images.map((img, i) => (
          <div key={i} style={{ width: "auto" }}>
            <div
              style={{
                display: "inline-block",
                marginRight: "16px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              <img
                src={img}
                alt={`banner-${i}`}
                style={{ display: "block", width: "auto", maxHeight: "250px", objectFit: "contain" }}
              />
            </div>
          </div>
        ))}
      </Slider>
    </>
  );
}
