// src/components/CustomerCard.jsx
import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import styles from "./CustomerCard.module.css";

function initials(firstName, lastName) {
  return ((firstName[0] || "") + (lastName[0] || "")).toUpperCase();
}

function CustomerCard({
  customer,
  onDelete,
  isEditing,
  onEditClick,
  onCancelEdit,
  onUpdate,
}) {
  const { firstName, lastName, email, phone, status, tags } = customer;

  // Initialize local state directly. Since it re-mounts on edit, this is always fresh.
  const [editForm, setEditForm] = useState({ ...customer });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (
      !editForm.firstName.trim() ||
      !editForm.lastName.trim() ||
      !editForm.email.trim()
    ) {
      alert("First name, Last name, and Email cannot be empty!");
      return;
    }
    onUpdate(editForm);
  };

  // --- RENDERING IF IN EDIT MODE ---
  if (isEditing) {
    return (
      <div className={`${styles.card} ${styles.cardEditing}`}>
        <div
          className={styles.header}
          style={{
            flexDirection: "column",
            gap: "10px",
            alignItems: "stretch",
          }}
        >
          <h4 style={{ margin: 0, color: "var(--primary-700)" }}>
            Edit Customer Details
          </h4>

          <input
            type="text"
            name="firstName"
            value={editForm.firstName}
            onChange={handleInputChange}
            placeholder="First Name"
            style={{
              padding: "6px 10px",
              borderRadius: "4px",
              border: "1px solid var(--border-default)",
            }}
          />
          <input
            type="text"
            name="lastName"
            value={editForm.lastName}
            onChange={handleInputChange}
            placeholder="Last Name"
            style={{
              padding: "6px 10px",
              borderRadius: "4px",
              border: "1px solid var(--border-default)",
            }}
          />
          <input
            type="email"
            name="email"
            value={editForm.email}
            onChange={handleInputChange}
            placeholder="Email Address"
            style={{
              padding: "6px 10px",
              borderRadius: "4px",
              border: "1px solid var(--border-default)",
            }}
          />
          <input
            type="text"
            name="phone"
            value={editForm.phone}
            onChange={handleInputChange}
            placeholder="Phone Number"
            style={{
              padding: "6px 10px",
              borderRadius: "4px",
              border: "1px solid var(--border-default)",
            }}
          />

          <select
            name="status"
            value={editForm.status}
            onChange={handleInputChange}
            style={{
              padding: "6px 10px",
              borderRadius: "4px",
              border: "1px solid var(--border-default)",
            }}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className={styles.footer} style={{ marginTop: "10px" }}>
          <button
            onClick={onCancelEdit}
            className={styles.deleteButton}
            style={{
              backgroundColor: "#f1f5f9",
              color: "#475569",
              border: "1px solid #cbd5e1",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className={styles.deleteButton}
            style={{ backgroundColor: "var(--action-primary)", color: "white" }}
          >
            Save Changes
          </button>
        </div>
      </div>
    );
  }

  // --- STANDARD DISPLAY MODE ---
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatar}>{initials(firstName, lastName)}</div>
        <div className={styles.nameBlock}>
          <p className={styles.name}>
            {firstName} {lastName}
          </p>
        </div>
        <span
          className={`${styles.badge} ${status === "active" ? styles.badgeActive : styles.badgeInactive}`}
        >
          {status}
        </span>
      </div>

      <div className={styles.meta}>
        <div className={styles.metaRow}>
          <Mail size={14} />
          {email}
        </div>
        {phone && (
          <div className={styles.metaRow}>
            <Phone size={14} />
            {phone}
          </div>
        )}
      </div>

      <div className={styles.footer}>
        <div className={styles.tags}>
          {tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={onEditClick}
            className={styles.deleteButton}
            style={{ color: "var(--primary-700)", background: "none" }}
          >
            Edit
          </button>
          <button
            className={styles.deleteButton}
            onClick={() => onDelete(customer.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default CustomerCard;
