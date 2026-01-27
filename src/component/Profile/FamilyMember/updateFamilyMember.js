import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const CUSTOMER_BASE_URL = "https://online-tech.in/api/Customer";
const MASTER_BASE_URL = "https://online-tech.in/api/MasterAPI";

export default function UpdateFamilyMember({ editData, userId, onCancel, onSuccess }) {
  const [form, setForm] = useState({});
  const [previewPhoto, setPreviewPhoto] = useState(null);
  const [relations, setRelations] = useState([]);
  const [changedFields, setChangedFields] = useState({}); // Track only changed fields

  useEffect(() => {
    const fetchRelations = async () => {
      try {
        const res = await axios.get(`${MASTER_BASE_URL}/GetAllRelations`);
        setRelations(res.data || []);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch relations");
      }
    };
    fetchRelations();
  }, []);

  useEffect(() => {
    if (editData) {
      setForm({ ...editData, UploadPhoto: null });
      setPreviewPhoto(editData.uploadPhoto ? `https://www.online-tech.in/uploads/${editData.uploadPhoto}` : null);
    }
  }, [editData]);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    let newValue;

    if (type === "checkbox") newValue = checked;
    else if (type === "file") newValue = files[0];
    else newValue = value;

    setForm((prev) => ({ ...prev, [name]: newValue }));
    setChangedFields((prev) => ({ ...prev, [name]: newValue }));

    if (type === "file" && files[0]) setPreviewPhoto(URL.createObjectURL(files[0]));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editData?.id) return toast.error("Invalid member data");

    const formData = new FormData();
    formData.append("Id", editData.id);
    formData.append("UserId", userId);

    // Append only changed fields to prevent deleting existing data
    Object.entries(changedFields).forEach(([key, val]) => {
      if (val === "" || val === null || val === undefined) return;

      if (key === "UploadPhoto" && val instanceof File) {
        formData.append("UploadPhoto", val);
      } else if (["Age", "RelationId", "HeightCM", "WeightKG"].includes(key)) {
        formData.append(key, Number(val));
      } else if (key === "IsDefault") {
        formData.append(key, val ? true : false);
      } else {
        formData.append(key, val);
      }
    });

    // Preserve existing photo if user did not upload a new one
    if (!changedFields.UploadPhoto && editData.uploadPhoto) {
      formData.append("ExistingPhoto", editData.uploadPhoto);
    }

    try {
      const res = await axios.post(`${CUSTOMER_BASE_URL}/FamilyMemberUpdate`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data?.succeeded) {
        toast.success("Family Member Updated Successfully");
        onSuccess?.();
      } else {
        toast.error(res.data?.message || "Update failed");
      }
    } catch (err) {
      console.error(err);
      toast.error("Update error");
    }
  };

  return (
    <form onSubmit={handleUpdate} className="p-4 mt-3">
      <div className="row g-3">
        <div className="col-md-6">
          <label>First Name *</label>
          <input type="text" name="FirstName" className="form-control" value={form.FirstName || ""} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <label>Last Name</label>
          <input type="text" name="LastName" className="form-control" value={form.LastName || ""} onChange={handleChange} />
        </div>
        <div className="col-md-6">
          <label>Relation *</label>
          <select name="RelationId" className="form-control" value={form.RelationId || ""} onChange={handleChange} required>
            <option value="">Select Relation</option>
            {relations.map((r) => (
              <option key={r.id} value={r.id}>{r.relationName}</option>
            ))}
          </select>
        </div>
        <div className="col-md-6">
          <label>Age</label>
          <input type="number" name="Age" className="form-control" value={form.Age || ""} onChange={handleChange} />
        </div>
        <div className="col-md-6">
          <label>Gender</label>
          <select name="Gender" className="form-control" value={form.Gender || ""} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
        <div className="col-md-6">
          <label>Date of Birth</label>
          <input type="date" name="DateOfBirth" className="form-control" value={form.DateOfBirth ? form.DateOfBirth.split("T")[0] : ""} onChange={handleChange} />
        </div>
        <div className="col-md-6">
          <label>Height CM</label>
          <input type="number" name="HeightCM" className="form-control" value={form.HeightCM || ""} onChange={handleChange} />
        </div>
        <div className="col-md-6">
          <label>Weight KG</label>
          <input type="number" name="WeightKG" className="form-control" value={form.WeightKG || ""} onChange={handleChange} />
        </div>
        <div className="col-md-6">
          <label>Blood Group</label>
          <input type="text" name="BloodGroup" className="form-control" value={form.BloodGroup || ""} onChange={handleChange} />
        </div>
        <div className="col-md-12">
          <label>Address</label>
          <input type="text" name="Address" className="form-control" value={form.Address || ""} onChange={handleChange} />
        </div>
        <div className="col-md-12">
          <label>Upload Photo</label>
          <input type="file" className="form-control" name="UploadPhoto" onChange={handleChange} />
          {previewPhoto && <img src={previewPhoto} alt="preview" style={{ width: 100, height: 100, objectFit: "cover" }} className="mt-2 rounded" />}
        </div>
        <div className="col-md-12">
          <label className="form-check-label">
            <input type="checkbox" name="IsDefault" checked={form.IsDefault || false} onChange={handleChange} className="form-check-input me-2" />
            Set as Default
          </label>
        </div>
      </div>
      <div className="mt-3 text-end">
        <button type="button" onClick={onCancel} className="btn btn-secondary me-2">Cancel</button>
        <button type="submit" className="btn btn-danger">Update Member</button>
      </div>
    </form>
  );
}
