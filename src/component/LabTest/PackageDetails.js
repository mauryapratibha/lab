import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { FaStar } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

export default function PackageDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [pkg, setPkg] = useState(null);
  const [tests, setTests] = useState([]);

  const [openDrawer, setOpenDrawer] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);

  useEffect(() => {
    const fetchPackage = async () => {
      const res = await axios.get(
        "https://online-tech.in/api/MasterAPI/TestPackagesById",
        { params: { PackageId: id } }
      );

      if (res.data?.succeeded && res.data.data?.length) {
        const data = res.data.data[0];
        setPkg(data);

        if (data.testPackageDetailsJson) {
          setTests(JSON.parse(data.testPackageDetailsJson));
        }
      }
    };
    fetchPackage();
  }, [id]);

  if (!pkg) return null;

  return (
    <>
      {/* OVERLAY */}
      {openDrawer && (
        <div
          onClick={() => setOpenDrawer(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            zIndex: 9990,
          }}
        />
      )}

      {/* RIGHT SLIDER PANEL */}
      {openDrawer && selectedTest && (
        <div
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            width: "420px",
            height: "100vh",
            background: "#fff",
            boxShadow: "-2px 0 10px rgba(0,0,0,0.2)",
            zIndex: 9999,
            overflowY: "auto",
            transition: "all 0.3s ease",
          }}
        >
          <div className="p-3 border-bottom d-flex justify-content-between">
            <h5 className="m-0">{selectedTest.TestName}</h5>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setOpenDrawer(false)}
            >
              ✖
            </button>
          </div>

          <div className="p-3">
            <img
              src={selectedTest.Image || "https://placehold.co/300x200"}
              className="img-fluid mb-3"
              alt={selectedTest.TestName}
            />

            <p className="text-muted">{selectedTest.Description || "No description available"}</p>

            <div className="fw-bold mb-3">Price: ₹{selectedTest.TestPriceInPackage}</div>

            <button
              className="btn btn-danger w-100"
              onClick={() => addToCart(selectedTest)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}

      {/* MAIN PAGE */}
      <div className="container-fluid py-4">
        <div className="row g-4 align-items-start mb-4 mt-2">
          {/* LEFT IMAGE */}
          <div className="col-md-4">
            <div className="border rounded p-3 bg-white text-center">
              <img
                src={
                  pkg.packageImage
                    ? `https://online-tech.in/PackageImage/${pkg.packageImage}`
                    : "https://placehold.co/300x200"
                }
                alt={pkg.packageName}
                className="img-fluid"
                style={{
                  height: "290px",
                  width: "100%",
                  objectFit: "contain",
                }}
              />
            </div>
          </div>

          {/* RIGHT DETAILS */}
          <div className="col-md-8">
            <h4 className="fw-bold mb-1">{pkg.packageName}</h4>

            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="badge bg-success">
                4.2 <FaStar size={12} />
              </span>
              <small className="text-muted">2,900 Ratings</small>
            </div>

            <p className="text-muted mb-3">{pkg.description}</p>

            {/* RATING BOX */}
            <div className="border rounded p-3 bg-white">
              <h6 className="fw-bold mb-3">Product Ratings & Reviews</h6>

              <div className="row">
                <div className="col-md-3 text-center">
                  <div
                    className="fw-bold text-success"
                    style={{ fontSize: "36px" }}
                  >
                    3.9 ★
                  </div>
                  <small className="text-muted">
                    3102 Ratings <br /> 1822 Reviews
                  </small>
                </div>

                <div className="col-md-9">
                  {[
                    ["Excellent", "65%", "bg-success", "2010"],
                    ["Very Good", "15%", "bg-success", "406"],
                    ["Good", "10%", "bg-warning", "238"],
                    ["Average", "0%", "bg-secondary", "0"],
                    ["Poor", "12%", "bg-danger", "448"],
                  ].map(([label, width, color, count], i) => (
                    <div className="d-flex align-items-center mb-2" key={i}>
                      <span style={{ width: "90px" }}>{label}</span>
                      <div
                        className="progress flex-grow-1 mx-2"
                        style={{ height: "8px" }}
                      >
                        <div className={`progress-bar ${color}`} style={{ width }} />
                      </div>
                      <span className="text-muted small">{count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* INCLUDED TESTS */}
        <h4 className="fw-bold text-danger text-center mb-3">Included Tests</h4>

        <div className="row g-3">
          {tests.map((test) => (
            <div className="col-6 col-md-4 col-lg-3" key={test.Id}>
              <div className="card border-0 shadow-sm h-100 text-center">
                <div className="card-body p-3">
                  <img
                    src={test.Image || "https://placehold.co/200"}
                    className="img-fluid"
                    alt={test.TestName}
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setSelectedTest(test);
                      setOpenDrawer(true);
                    }}
                  />

                  <h6 className="fw-semibold mb-1" style={{ fontSize: "14px" }}>
                    {test.TestName}
                  </h6>

                  <span className="badge bg-success mb-2">4.2 ★</span>

                  <div className="fw-bold">₹{test.TestPriceInPackage}</div>

                  <button
                    className="btn btn-danger btn-sm mt-2 w-100"
                    onClick={() => addToCart(test)}
                  >
                    Add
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
