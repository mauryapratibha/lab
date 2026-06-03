import React, { useContext, useState } from "react";
import { UserContext } from "../../../context/UserContext";
import UploadPrescriptionSlider from "./UploadPrescriptionSlider";
import CallPopup from "../../common/CallPopup.js";
import { usePopupLock } from "../../../context/PopupLockContext";

export default function PrescriptionOptions({ setShowLogin }) {
  const { user } = useContext(UserContext);
  const { openLock, closeLock } = usePopupLock();

  const [showUpload, setShowUpload] = useState(false);
  const [showCallPopup, setShowCallPopup] = useState(false);

  const isLoggedIn = !!user;

  const handleUploadClick = () => {
    if (!isLoggedIn) return setShowLogin?.(true);
    setShowUpload(true);
    openLock("call");
  };

  const handleCallClick = () => {
    setShowCallPopup(true);
    openLock("call");
  };

  return (
    <>
      <div className="px-4 py-6 bg-white rounded-xl shadow-sm mt-4">

      <h4 className="text-2xl md:text-3xl font-extrabold mb-6 text-red-600 tracking-wide text-center">
   Prescription Services
</h4>
        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* UPLOAD */}
          <div className="border rounded-xl p-4 text-center hover:shadow-md transition">
            <h3 className="font-medium text-gray-700">Upload Prescription</h3>
            <p className="text-xs text-gray-500 mt-1">
              Upload doctor prescription
            </p>

            <button
              onClick={handleUploadClick}
              className="mt-3 w-full bg-red-500 text-white py-2 rounded-lg text-sm"
            >
              Upload
            </button>
          </div>

          {/* CALL */}
          <div className="border rounded-xl p-4 text-center hover:shadow-md transition">
            <h3 className="font-medium text-gray-700">Call Expert</h3>
            <p className="text-xs text-gray-500 mt-1">
              Get medical help instantly
            </p>

            <button
              onClick={handleCallClick}
              className="mt-3 w-full bg-red-600 text-white py-2 rounded-lg text-sm"
            >
              Call Now
            </button>
          </div>

        </div>
      </div>

      {/* POPUPS */}
      {showUpload && (
        <UploadPrescriptionSlider
          isOpen={showUpload}
          onClose={() => {
            setShowUpload(false);
            closeLock("call");
          }}
        />
      )}

      {showCallPopup && (
        <CallPopup
          isOpen={showCallPopup}
          onClose={() => {
            setShowCallPopup(false);
            closeLock("call");
          }}
          user={user}
        />
      )}
    </>
  );
}