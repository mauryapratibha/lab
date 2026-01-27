import React from "react";
import home4 from "../assets/images/home4.avif";
import home5 from "../assets/images/home5.avif";
import home6 from "../assets/images/home6.avif";

function OfferCard({ img, title, bgColor }) {
  return (
    <div
      className="offer-card text-center rounded shadow-sm p-2"
      style={{
        backgroundColor: bgColor,
        width: "100%",
        maxWidth: "200px",
        height: "160px",
        margin: "0 auto",
      }}
    >
      <p className="text-danger fw-bold mb-1">UPTO 60% OFF</p>
      <img
        src={img}
        alt={title}
        className="img-fluid mb-1 rounded"
        style={{ width: "60px", height: "60px", objectFit: "contain" }}
      />
      <h6 className="fw-semibold mt-1">{title}</h6>
    </div>
  );
}

export default function OfferSection() {
  return (
    <div className="row mb-4 justify-content-center" style={{ rowGap: "10px", columnGap: "5px" }}>
      <div className="col-4 col-md-3 col-lg-2 p-1">
        <OfferCard img={home4} title="Test" bgColor="#ffe8e8" />
      </div>
      <div className="col-4 col-md-3 col-lg-2 p-1">
        <OfferCard img={home5} title="Report" bgColor="#dceffdff" />
      </div>
      <div className="col-4 col-md-3 col-lg-2 p-1">
        <OfferCard img={home6} title="Book Name" bgColor="#e8ffe8" />
      </div>
    </div>
  );
}
