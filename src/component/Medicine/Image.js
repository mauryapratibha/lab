import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import medicine1 from "../assets/images/medicine1.avif";
import medicine2 from "../assets/images/medicine2.avif";

export default function TwoImageRow() {
  return (
    <div className="container py-4">
      <div className="row g-3">
        {/* 🖼️ Image 1 */}
        <div className="col-12 col-md-6">
          <div className="card border-0 shadow-sm">
            <img
              src={medicine1}
              alt="Medicine 1"
              className="card-img-top rounded"
              style={{
                height: "300px", // ✅ fixed height
                objectFit: "cover", // ✅ maintain aspect ratio
              }}
            />
          </div>
        </div>

        {/* 🖼️ Image 2 */}
        <div className="col-12 col-md-6">
          <div className="card border-0 shadow-sm">
            <img
              src={medicine2}
              alt="Medicine 2"
              className="card-img-top rounded"
              style={{
                height: "300px", // ✅ same height
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
