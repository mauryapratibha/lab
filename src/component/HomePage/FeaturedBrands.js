import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { fetchBrands } from "../../services/HomePage/FeaturedBrandApi";

export default function FeaturedBrands() {
  const [brands, setBrands] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  // Detect drawer mode
  const isDrawerOpen = new URLSearchParams(location.search).get("drawer") === "true";

  useEffect(() => {
    const loadBrands = async () => {
      const data = await fetchBrands();
      const filtered = data.filter((brand) => brand.isActive && brand.isPop);
      setBrands(filtered);
    };
    loadBrands();
  }, []);

  const handleBrandClick = (brandId) => {
    navigate(`/brand-details/${brandId}?drawer=true`);
  };

  // Hide page when drawer is open
  if (isDrawerOpen) return null;

  return (
    <div className="container text-center mt-5 mb-5" style={{ maxWidth: "1000px" }}>
     
       {/* <div className="mt-4 me-4" style={{ marginTop: 0, paddingTop: 0 }}> */}
 
  <h4 className="text-2xl md:text-3xl font-extrabold mb-6 text-red-600 tracking-wide text-center">
Feature Brand
</h4>
      {/* Internal CSS */}
      <style>{`
        .brand-card {
          background-color: #fff;
          width: 90px;       /* chhota width */
          height: 90px;      /* chhota height */
          border-radius: 50%;
          overflow: hidden;
          border: 1px solid #ddd;
          box-shadow: 0 4px 10px rgba(0,0,0,0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          transition: transform 0.4s ease, box-shadow 0.4s ease, background-color 0.3s ease;
          cursor: pointer;
        }
        .brand-card:hover {
          transform: scale(1.2);
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
          background-color: #dc3545; /* bootstrap danger color */
        }
        .brand-name {
          font-size: 13px;
          color: #222;
          letter-spacing: 0.4px;
          margin-top: 6px;
          font-weight: 600;
          max-width: 90px;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
        }
        @media (max-width: 768px) {
          .brand-card { width: 70px; height: 70px; }
          .brand-name { font-size: 12px; max-width: 70px; }
        }
        @media (max-width: 480px) {
          .brand-card { width: 60px; height: 60px; }
          .brand-name { font-size: 11px; max-width: 60px; }
        }
      `}</style>

      {brands.length === 0 ? (
        <p className="text-secondary">Loading...</p>
      ) : (
        <div className="d-flex flex-wrap justify-content-center" style={{ gap: "20px" }}>
          {brands.map((brand) => (
            <div
              key={brand.id}
              style={{ textAlign: "center", cursor: "pointer" }}
              onClick={() => handleBrandClick(brand.id)}
            >
              <div className="brand-card">
                <img
                  src={`https://online-tech.in/${brand.image}`}
                  alt={brand.brandName}
                  style={{
                    width: "65px",
                    height: "65px",
                    objectFit: "contain",
                    borderRadius: "50%",
                  }}
                  onError={(e) =>
                    (e.target.src = "https://placehold.co/65x65?text=No+Image")
                  }
                />
              </div>
              <p className="brand-name">{brand.brandName}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
