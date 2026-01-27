import { useState } from "react";
import { updateUserAddress }from "../../../services/addressApi/addressApi";

export default function AddressEditForm({ data, addressTypes, onSuccess, onCancel }) {

  const [form, setForm] = useState({
    AddressTitle: data.addressTitle,
    FaltHousNumber: data.faltHousNumber,
    Street: data.street,
    Locality: data.locality,
    Pincode: data.pincode,
    AddressTypeID: data.addressTypeID,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { ...data, ...form };

    const response = await updateUserAddress(payload);
    alert(response.message);
    onSuccess();
  };

  return (
    <form className="card p-3 shadow-sm">
      <h6 className="fw-bold text-danger">Update Address</h6>

      {[{ label: "Address Title", key: "AddressTitle" },
        { label: "Flat / House Number", key: "FaltHousNumber" },
        { label: "Street", key: "Street" },
        { label: "Locality", key: "Locality" },
        { label: "Pincode", key: "Pincode" }].map((f, i) => (
        <input
          key={i}
          className="form-control mb-2"
          placeholder={f.label}
          value={form[f.key]}
          onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
          required
        />
      ))}

      <select
        className="form-select mb-2"
        value={form.AddressTypeID}
        onChange={(e) => setForm({ ...form, AddressTypeID: e.target.value })}
      >
        {addressTypes.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
      </select>

      <button className="btn btn-danger me-2" onClick={handleSubmit}>Update</button>
      <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
    </form>
  );
}
