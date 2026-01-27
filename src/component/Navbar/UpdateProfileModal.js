import React, { useEffect, useState } from "react";
import { fetchCustomerById, updateCustomer } from "../../services/Navbar/UpdateProfile";

export default function UpdateProfileModal({ show, onClose }) {
  const user = JSON.parse(localStorage.getItem("medarphaUser"));
  const userId = user?.id || user?.userId;

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    id: user?.id || user?.userId || "",
    customerName: user?.customerName || user?.name || "",
    emailId: user?.emailId || user?.email || "",
    phoneNumber: user?.phoneNumber || user?.phone || "",
    uploadPhoto: null,
  });

  const [previewPhoto, setPreviewPhoto] = useState(user?.uploadPhotoUrl || null);

  useEffect(() => {
    if (show && userId) {
      setLoading(true);
      fetchCustomerById(userId)
        .then((data) => {
          setFormData({
            id: data.id || "",
            customerName: data.customerName || "",
            emailId: data.emailId || "",
            phoneNumber: data.phoneNumber || "",
            uploadPhoto: null,
          });
          setPreviewPhoto(data.photo || null);
        })
        .catch((err) => console.error("Fetch Error:", err))
        .finally(() => setLoading(false));
    }
  }, [show, userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({ ...prev, uploadPhoto: file }));

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewPhoto(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = async () => {
    try {
      setLoading(true);

      const dataToSend = new FormData();
      dataToSend.append("id", formData.id);
      dataToSend.append("customerName", formData.customerName);
      dataToSend.append("emailId", formData.emailId);
      dataToSend.append("phoneNumber", formData.phoneNumber);
      if (formData.uploadPhoto) dataToSend.append("uploadPhoto", formData.uploadPhoto);

      const updatedData = await updateCustomer(dataToSend);

      localStorage.setItem(
        "medarphaUser",
        JSON.stringify({
          ...user,
          ...updatedData,
          customerName: updatedData.customerName || formData.customerName,
          emailId: updatedData.emailId || formData.emailId,
          phoneNumber: updatedData.phoneNumber || formData.phoneNumber,
          uploadPhotoUrl: updatedData.photo || previewPhoto,
        })
      );

      alert("✅ Profile updated successfully!");
      onClose();
    } catch (error) {
      console.error("Update Error:", error);
      alert("❌ Update failed!");
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <div
      className="modal d-block"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content p-3 rounded-4 shadow">
          <div className="modal-header border-0">
            <h5 className="modal-title fw-semibold">Update Profile</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            {loading ? (
              <p className="text-center">Loading...</p>
            ) : (
              <>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="emailId"
                    value={formData.emailId}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Phone</label>
                  <input
                    type="text"
                    className="form-control"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Profile Photo</label>
                  <input
                    type="file"
                    className="form-control"
                    onChange={handlePhotoChange}
                  />
                </div>

                {previewPhoto && (
                  <div className="mb-3 text-center">
                    <img
                      src={previewPhoto}
                      alt="Preview"
                      className="img-fluid rounded-3"
                      style={{ maxWidth: "150px" }}
                    />
                  </div>
                )}
              </>
            )}
          </div>

          <div className="modal-footer border-0 flex-column flex-sm-row gap-2 gap-sm-0">
            <button className="btn btn-secondary w-100 w-sm-auto px-4" onClick={onClose}>
              Cancel
            </button>
            <button
              className="btn btn-success w-100 w-sm-auto px-4"
              onClick={handleUpdate}
              disabled={loading}
            >
              {loading ? "Updating..." : "Update"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
