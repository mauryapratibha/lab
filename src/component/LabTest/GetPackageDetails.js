import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function PackageDetails() {
  const { id } = useParams();

  const [packageData, setPackageData] = useState(null);
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Slider state
  const [showSlider, setShowSlider] = useState(false);
  const [sliderData, setSliderData] = useState(null);
  const [sliderTests, setSliderTests] = useState([]);

  /* ================= FETCH MAIN PACKAGE DATA ================= */
  useEffect(() => {
    const fetchPackage = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          "https://online-tech.in/api/MasterAPI/TestPackagesById",
          { params: { PackageId: id } }
        );

        if (res.data?.succeeded && res.data.data?.length > 0) {
          const pkg = res.data.data[0];
          setPackageData(pkg);

          if (pkg.testPackageDetailsJson) {
            setTests(JSON.parse(pkg.testPackageDetailsJson));
          }
        }
      } catch (err) {
        console.error("Main Package API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPackage();
  }, [id]);

  /* ================= FETCH SLIDER DATA ================= */
  const openSlider = async () => {
    try {
      const res = await axios.post(
        "https://online-tech.in/api/MasterAPI/get-package-details",
        [Number(id)], // ✅ POST payload must be array
        { headers: { "Content-Type": "application/json" } }
      );

      const responseData = res.data?.data?.[0];
      if (!responseData) {
        console.error("Slider: Package not found");
        return;
      }

      setSliderData(responseData.package);
      setSliderTests(responseData.details || []);
      setShowSlider(true);
    } catch (err) {
      console.error("Slider API Error:", err);
    }
  };

  if (loading)
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-danger" />
        <p>Loading Package...</p>
      </div>
    );

  if (!packageData) return <h4 className="text-center text-danger">Package Not Found</h4>;

  return (
    <>
      {/* ================= MAIN PACKAGE PAGE ================= */}
      <div className="container my-5">
        <div className="card shadow-lg border-0">
          <div className="card-body">
            {/* Package Image */}
            <div className="text-center mb-4">
              <img
                src={
                  packageData.packageImage
                    ? `https://online-tech.in/PackageImage/${packageData.packageImage}`
                    : "https://placehold.co/400x200?text=Package+Image"
                }
                alt={packageData.packageName}
                className="img-fluid rounded shadow-sm"
                style={{ height: "220px", objectFit: "cover", cursor: "pointer" }}
                onClick={openSlider} // ✅ open slider on click
              />
              <small className="text-muted d-block mt-1">
                Click image to view package details
              </small>
            </div>

            {/* Package Info */}
            <h3 className="fw-bold text-danger">{packageData.packageName}</h3>
            <p className="text-muted">{packageData.description}</p>
            <p className="fw-bold fs-5">
              Price:
              <span className="text-success ms-2">₹{packageData.packagePrice}</span>
              {packageData.discountPrice > 0 && (
                <span className="text-danger ms-2">-₹{packageData.discountPrice} OFF</span>
              )}
            </p>

            <div className="mb-3">
              {packageData.isFasting && <span className="badge bg-warning text-dark me-2">Fasting Required</span>}
              {packageData.isPopular && <span className="badge bg-success">Popular</span>}
            </div>

            <hr />

            {/* Tests List */}
            <h5 className="fw-bold mb-3">Included Tests</h5>
            <div className="row g-3">
              {tests.map((test) => (
                <div key={test.Id} className="col-12 col-md-6 col-lg-4">
                  <div className="p-3 rounded bg-light border">
                    <h6 className="fw-bold mb-1">{test.TestName}</h6>
                    <p className="mb-0">₹{test.TestPriceInPackage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================= RIGHT SIDE SLIDER ================= */}
      {showSlider && sliderData && (
        <>
          {/* Overlay */}
          <div
            className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
            style={{ zIndex: 1040 }}
            onClick={() => setShowSlider(false)}
          />

          {/* Slider */}
          <div
            className="position-fixed top-0 end-0 bg-white shadow-lg p-4 overflow-auto"
            style={{
              width: "420px",
              height: "100vh",
              zIndex: 1050,
              borderRadius: "20px 0 0 20px",
              animation: "slideIn 0.4s ease forwards",
            }}
          >
            <button
              className="btn-close position-absolute top-0 end-0 m-3"
              onClick={() => setShowSlider(false)}
            />

            <div className="text-center mb-3">
              <img
                src={
                  sliderData.packageImage
                    ? `https://online-tech.in/PackageImage/${sliderData.packageImage}`
                    : "https://placehold.co/300x180?text=No+Image"
                }
                className="img-fluid rounded"
                style={{ height: "180px", objectFit: "cover" }}
                alt={sliderData.packageName}
              />
            </div>

            <h4 className="fw-bold text-danger text-center">{sliderData.packageName}</h4>
            <p className="text-secondary text-center">{sliderData.description}</p>

            <div className="text-center fs-3 fw-bold text-success mb-3">
              ₹{sliderData.packagePrice}
            </div>

            <h6 className="fw-bold mb-3">Included Tests</h6>
            {sliderTests.length > 0 ? (
              sliderTests.map((test) => (
                <div
                  key={test.id}
                  className="d-flex justify-content-between border rounded p-2 mb-2"
                >
                  <span>Test ID: {test.testId}</span>
                  <strong>₹{test.testPriceInPackage}</strong>
                </div>
              ))
            ) : (
              <p className="text-muted">No tests available</p>
            )}

            <button className="btn btn-danger w-100 rounded-pill fw-bold mt-4">
              Add Package to Cart
            </button>
          </div>

          {/* Animation */}
          <style>
            {`
              @keyframes slideIn {
                from { transform: translateX(100%); }
                to { transform: translateX(0); }
              }
            `}
          </style>
        </>
      )}
    </>
  );
}
