import React from "react";

export default function PrescriptionOptions() {
  return (
    <div className="container mb-4">
      <h4 className="fw-bold text-danger text-center mb-3">
        Prescription Options
      </h4>

      <div className="row justify-content-center g-3">
        {/* Card 1 */}
        <div className="col-12 col-md-6 col-lg-5">
          <div className="p-3 border rounded shadow-sm text-center h-100">
            <h5 className="fw-bold text-dark">No prescription?</h5>
            <h5 className="fw-bold text-dark">No problem!</h5>

            <p className="mb-1">Place order & get free doctor</p>
            <p className="mb-3">Consultation call in 5 min!</p>

            <button className="btn btn-danger w-75 w-md-50">
              Order Now
            </button>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-12 col-md-6 col-lg-5">
          <div className="p-3 border rounded shadow-sm text-center h-100">
            <h5 className="fw-bold text-dark">Have a</h5>
            <h5 className="fw-bold text-dark">prescription?</h5>

            <p className="mb-1">Simply upload and we</p>
            <p className="mb-3">
              Will help place order on your behalf
            </p>

            <button className="btn btn-danger w-75 w-md-50">
              Upload
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
