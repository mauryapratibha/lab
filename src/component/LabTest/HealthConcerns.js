import React from "react";

export default function HealthConcerns() {
  const concerns = [
    "Diabetes", "Heart Health", "Thyroid", "Kidney", "Liver", "Covid-19"
  ];

  return (
    <div className="my-4">
     
        <h4 className="fw-bold text-danger text-center mb-3 mt-4">Health Concerns</h4>
      <div className="d-flex flex-wrap gap-2">
        {concerns.map((item, i) => (
          <span
            key={i}
            className="badge bg-light text-dark border px-3 py-2"
            style={{ cursor: "pointer" }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
