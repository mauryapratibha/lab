import React, { useEffect, useState } from "react";
import LabCard from "./LabCard";
import { fetchLabsData } from "../../services/LabTestApi/LabList";

export default function LabList() {
  const [labs, setLabs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getLabs = async () => {
      try {
        setLoading(true);
        const data = await fetchLabsData();
        setLabs(data);
      } catch (err) {
        console.error("❌ Error fetching labs:", err);
        setError("⚠️ Failed to fetch labs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    getLabs();
  }, []);

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center my-5">
        <div className="spinner-border text-primary" role="status"></div>
        <span className="ms-2 text-muted">Loading labs...</span>
      </div>
    );

  if (error)
    return (
      <p className="text-center text-danger my-5 fw-semibold">{error}</p>
    );

  if (labs.length === 0)
    return <p className="text-center text-muted my-5">No labs found.</p>;

  return (
    <div className="container my-5">
      <h4 className="fw-bold mb-4 text-danger text-center">Available Labs</h4>

      <div className="row g-4">
        {labs.map((lab) => (
          <div
            key={lab.id}
            className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center"
          >
            <LabCard lab={lab} />
          </div>
        ))}
      </div>
    </div>
  );
}
