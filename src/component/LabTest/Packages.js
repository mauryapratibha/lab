import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllPackages } from "../../services/LabTestApi/packageService";

export default function PackageBannerCard() {
  const [packages, setPackages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadPackages();
  }, []);

  const loadPackages = async () => {
    const data = await getAllPackages();
    setPackages(data);
  };

  const handleViewPackage = (pkg) => {
    navigate(`/package/${pkg.packageID || pkg.packageId}`);
  };

  return (
    <>
      <div className="container mt-4 mb-2">
        <h4 className="fw-bold text-danger text-center">
          Popular Health Packages
        </h4>
      </div>

      <div
        className="container-fluid my-4"
        style={{
          background: "#540863",
          borderRadius: "18px",
          padding: "25px",
        }}
      >
        <div className="row g-4">
          {packages.map((pkg) => (
            <div
              className="col-12 col-md-6 col-lg-2"
              key={pkg.packageID || pkg.packageId}
            >
              <div
                className="card border-0 shadow-sm h-100 d-flex flex-column"
                style={{
                  borderRadius: "14px",
                  height: "370px",
                  overflow: "hidden",
                }}
              >
                <div
                  className="card-body d-flex flex-column"
                  style={{ overflowY: "auto" }}
                >
                  <h5 className="fw-bold mb-2 text-danger">{pkg.packageName}</h5>

                  <p className="fw-bold">
                    Price:
                    <span className="text-success"> ₹{pkg.packagePrice}</span>
                    {pkg.discountPrice > 0 && (
                      <span className="text-danger ms-2">
                        -₹{pkg.discountPrice} OFF
                      </span>
                    )}
                  </p>

                  <div
                    className="p-2 rounded mb-3"
                    style={{
                      backgroundColor: "#e8f5e9",
                      border: "1px solid #c8e6c9",
                    }}
                  >
                    <h6 className="fw-bold mb-2">Included Tests:</h6>

                    <div className="d-flex flex-wrap gap-2">
                      {pkg.details?.map((test) => (
                        <div
                          key={test.id}
                          className="p-1 rounded text-dark"
                          style={{
                            backgroundColor: "#c8e6c9",
                            fontSize: "11px",
                            minWidth: "100px",
                          }}
                        >
                          <strong>{test.testName}</strong>
                          <br />
                          <small>₹{test.testPrice}</small>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    className="btn btn-danger btn-sm rounded w-100 fw-semibold mt-auto"
                    onClick={() => handleViewPackage(pkg)}
                  >
                    View Package
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
