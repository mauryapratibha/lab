import React, { useEffect, useState } from "react";
import { getFamilyMembersById } from "../../../services/Profile/FamilyMember/FamilyMemeberById";
import axios from "axios";
import { toast } from "react-toastify";

export default function FamilyMembers({ onAddNew, onEdit }) {
  const user = JSON.parse(localStorage.getItem("medarphaUser"));
  const userId = parseInt(user?.id || user?.userId || 0);

  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch family members
  const fetchMembers = async () => {
    setLoading(true);
    try {
      const data = await getFamilyMembersById(userId);

      if (!data || data.length === 0) {
        setError("No family members found.");
        setMembers([]);
      } else {
        setMembers(data);
        setError("");
      }
    } catch (err) {
      setError("Failed to fetch family members.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  // Delete member
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this member?")) return;

    try {
      const response = await axios.delete(
        `https://online-tech.in/api/Customer/DeleteFamilyMember/${id}`
      );
      toast.success(response.data?.message || "Deleted successfully!");
      fetchMembers();
    } catch (error) {
      toast.error("Failed to delete family member");
    }
  };

  return (
    <div className="container mt-4">
      {/* Header + Add New button */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="text-danger mb-0">👨‍👩‍👧 Family Members</h4>
        <button className="btn btn-danger btn-sm" onClick={onAddNew}>
          + Add New
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center mt-4 text-secondary">Loading family members...</div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="text-center mt-4 text-danger">{error}</div>
      )}

      {/* Members list */}
      {!loading && !error && (
        <div className="row">
          {members.map((m) => (
            <div className="col-md-4 mb-4" key={m.id}>
              <div className="card shadow-sm border-0 rounded-4 p-3 text-center">
                {/* Member photo */}
                {m.uploadPhoto ? (
                  <img
                    src={`https://online-tech.in/uploads/${m.uploadPhoto}`}
                    alt={m.firstName}
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                      borderRadius: "8px",
                      marginBottom: "12px",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "50%",
                      height: "50px",
                      backgroundColor: "#f0f0f0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "8px",
                      marginBottom: "12px",
                    }}
                  >
                    No Photo
                  </div>
                )}

                <h5 className="text-primary">{m.firstName} {m.lastName}</h5>
                <p className="mb-1"><strong>Relation:</strong> {m.relationName || m.relationId}</p>
                <p className="mb-1"><strong>Age:</strong> {m.age}</p>
                <p className="mb-1"><strong>Gender:</strong> {m.gender}</p>
                <p className="mb-1"><strong>Blood Group:</strong> {m.bloodGroup}</p>
                <p className="text-muted small mb-2"><strong>Address:</strong> {m.address}</p>

                <div className="d-flex justify-content-between">
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => onEdit(m)}
                  >
                    ✏ Edit
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(m.id)}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
