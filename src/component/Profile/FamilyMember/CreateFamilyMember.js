import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import {
  insertFamilyMember,
  getAllRelations,
} from "../../../services/Profile/FamilyMember/CreateFamilyMember";

export default function CreateFamilyMember({ onCancel }) {
  const user = JSON.parse(localStorage.getItem("medarphaUser"));
  const userId = user?.id || user?.userId;

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    relationId: "",
    gender: "",
    dateOfBirth: "",
    heightCM: "",
    weightKG: "",
    bloodGroup: "",
    address: "",
    isDefault: false,
    photo: null,
  });

  const [relations, setRelations] = useState([]);
  const [loading, setLoading] = useState(false);

  // ---------------- Fetch Relations ----------------
  const fetchRelations = async () => {
    try {
      const data = await getAllRelations();
      setRelations(data);
    } catch (err) {
      console.error("Fetch Relations Error:", err);
      toast.error("Failed to fetch relations");
    }
  };

  useEffect(() => {
    fetchRelations();
  }, []);

  // ---------------- Handle Input ----------------
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "file") {
      setFormData((prev) => ({ ...prev, photo: files[0] }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  // ---------------- Handle Submit ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await insertFamilyMember(formData, userId);

      if (res?.succeeded) {
        toast.success(res.message || "Family member added successfully");

        // reset form (stay on same page)
        setFormData({
          firstName: "",
          lastName: "",
          age: "",
          relationId: "",
          gender: "",
          dateOfBirth: "",
          heightCM: "",
          weightKG: "",
          bloodGroup: "",
          address: "",
          isDefault: false,
          photo: null,
        });
      } else {
        toast.error(res?.message || "Insert failed");
      }
    } catch (err) {
      console.error("Insert Error:", err);
      toast.error("Insert failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid mt-4">
      <div className="card shadow-sm p-4 w-100">
        <h4 className="mb-4">Add Family Member</h4>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            {/* First Name */}
            <div className="col-md-6">
              <input
                name="firstName"
                className="form-control"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Last Name */}
            <div className="col-md-6">
              <input
                name="lastName"
                className="form-control"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
              />
            </div>

            {/* Age */}
            <div className="col-md-4">
              <input
                name="age"
                type="number"
                className="form-control"
                placeholder="Age"
                value={formData.age}
                onChange={handleChange}
              />
            </div>

            {/* Relation */}
            <div className="col-md-8">
              <select
                name="relationId"
                className="form-select"
                value={formData.relationId}
                onChange={handleChange}
                required
              >
                <option value="">Select Relation</option>
                {relations.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.relationName}
                  </option>
                ))}
              </select>
            </div>

            {/* Gender */}
            <div className="col-md-6">
              <select
                name="gender"
                className="form-select"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            {/* DOB */}
            <div className="col-md-6">
              <input
                name="dateOfBirth"
                type="date"
                className="form-control"
                value={formData.dateOfBirth}
                onChange={handleChange}
              />
            </div>

            {/* Height */}
            <div className="col-md-6">
              <input
                name="heightCM"
                type="number"
                className="form-control"
                placeholder="Height (CM)"
                value={formData.heightCM}
                onChange={handleChange}
              />
            </div>

            {/* Weight */}
            <div className="col-md-6">
              <input
                name="weightKG"
                type="number"
                className="form-control"
                placeholder="Weight (KG)"
                value={formData.weightKG}
                onChange={handleChange}
              />
            </div>

            {/* Blood Group */}
            <div className="col-md-6">
              <input
                name="bloodGroup"
                className="form-control"
                placeholder="Blood Group"
                value={formData.bloodGroup}
                onChange={handleChange}
              />
            </div>

            {/* Address */}
            <div className="col-md-6">
              <input
                name="address"
                className="form-control"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            {/* Photo */}
            <div className="col-12">
              <input
                type="file"
                className="form-control"
                onChange={handleChange}
              />

              {formData.photo && (
                <img
                  src={URL.createObjectURL(formData.photo)}
                  alt="preview"
                  className="img-thumbnail mt-2"
                  style={{
                    width: 120,
                    height: 120,
                    objectFit: "cover",
                  }}
                />
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="d-flex justify-content-end mt-4">
            <button
              type="submit"
              className="btn btn-primary me-2"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save"}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
