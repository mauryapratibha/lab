import React, { useState } from "react";
import FamilyMembers from "./FamilyMembers";
import CreateFamilyMember from "./CreateFamilyMember";

export default function FamilyContainer() {
  const [showForm, setShowForm] = useState(false);
  const [editMember, setEditMember] = useState(null);
  const [formSaved, setFormSaved] = useState(false); // toggle flag

  const handleAddNew = () => {
    setEditMember(null);
    setShowForm(true);
  };

  const handleEdit = (member) => {
    setEditMember(member);
    setShowForm(true);
  };

  const handleFormSaved = () => {
    setShowForm(false);
    setFormSaved(prev => !prev); // toggle to force refresh
  };

  const handleCancel = () => {
    setShowForm(false);
  };

  return (
    <div>
      {!showForm && (
        <FamilyMembers
          onAddNew={handleAddNew}
          onEdit={handleEdit}
          formSaved={formSaved} // pass toggle flag
        />
      )}

      {showForm && (
        <CreateFamilyMember
          editMember={editMember}
          onSave={handleFormSaved}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}
