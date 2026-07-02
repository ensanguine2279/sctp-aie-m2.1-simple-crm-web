// src/App.jsx
import { useState } from "react";

import { mockCustomers, generateCustomerId } from "./mockData";

import CustomerCard from "./components/CustomerCard";

import "./App.css";

function App() {
  const ALL_TAGS = ["VIP", "Lead", "Referral"];

  const [customers, setCustomers] = useState(mockCustomers);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("firstName");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    tags: [],
  });

  const handleAddCustomer = (e) => {
    e.preventDefault();

    const newCustomer = {
      id: generateCustomerId(),
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: "",
      status: form.status,
      tags: form.tags,
      company: "",
      notes: "",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setCustomers([...customers, newCustomer]);
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      status: "active",
      tags: [],
    });
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleDeleteCustomer = (customerId) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this customer?",
    );

    if (isConfirmed) {
      setCustomers(customers.filter((c) => c.id !== customerId));
    }
  };

  const handleTagToggle = (tag) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter((t) => t !== tag)
        : [...prev.tags, tag],
    }));
  };

  const handleUpdateCustomer = (updatedCustomer) => {
    setCustomers(
      customers.map((c) => (c.id === updatedCustomer.id ? updatedCustomer : c)),
    );
    setEditingId(null); // Clear editing state after saving
  };

  const filteredCustomers = customers.filter((customer) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      customer.firstName.toLowerCase().includes(searchLower) ||
      customer.lastName.toLowerCase().includes(searchLower) ||
      customer.email.toLowerCase().includes(searchLower)
    );
  });

  const sortedCustomers = [...filteredCustomers].sort((a, b) => {
    if (!sortField) return 0; // If no sort field is selected, leave the order as is

    return a[sortField].localeCompare(b[sortField]);
  });

  return (
    <div className="simple-crm">
      <h1>Simple CRM</h1>

      <form onSubmit={handleAddCustomer} className="add-customer-form">
        <h3>Add New Customer</h3>

        <div className="form-field">
          <label htmlFor="firstName">First name</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            placeholder="e.g. Sarah"
            value={form.firstName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="lastName">Last name</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            placeholder="e.g. Chen"
            value={form.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="e.g. sarah.chen@email.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="form-field">
          <label>Tags</label>
          <div className="tag-options">
            {ALL_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagToggle(tag)}
                className={`tag-toggle${form.tags.includes(tag) ? " tag-toggle-active" : ""}`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <button type="submit" className="submit-button">
          Add Customer
        </button>
      </form>

      <div className="customer-list">
        <h2>Customers ({customers.length})</h2>
        <div className="search-container" style={{ marginBottom: "20px" }}>
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search customers by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: "100%",
              maxWidth: "480px",
              padding: "10px 14px",
              border: "1px solid var(--border-default)",
              borderRadius: "8px",
              fontSize: "16px",
            }}
          />
        </div>
        <div
          className="sort-controls"
          style={{
            marginBottom: "20px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span
            style={{
              fontSize: "14px",
              color: "var(--text-muted)",
              fontWeight: "500",
            }}
          >
            Sort by:
          </span>

          <button
            type="button"
            onClick={() => setSortField("firstName")}
            style={{
              padding: "6px 14px",
              cursor: "pointer",
              borderRadius: "20px",
              border: "1px solid var(--border-default)",
              backgroundColor:
                sortField === "firstName" ? "var(--primary-100)" : "white",
              color:
                sortField === "firstName"
                  ? "var(--primary-700)"
                  : "var(--text-body)",
              fontWeight: sortField === "firstName" ? "600" : "400",
              fontSize: "14px",
            }}
          >
            First Name
          </button>

          <button
            type="button"
            onClick={() => setSortField("email")}
            style={{
              padding: "6px 14px",
              cursor: "pointer",
              borderRadius: "20px",
              border: "1px solid var(--border-default)",
              backgroundColor:
                sortField === "email" ? "var(--primary-100)" : "white",
              color:
                sortField === "email"
                  ? "var(--primary-700)"
                  : "var(--text-body)",
              fontWeight: sortField === "email" ? "600" : "400",
              fontSize: "14px",
            }}
          >
            Email
          </button>

          {sortField && (
            <button
              type="button"
              onClick={() => setSortField("")}
              style={{
                background: "none",
                border: "none",
                color: "var(--text-muted)",
                cursor: "pointer",
                fontSize: "13px",
                textDecoration: "underline",
              }}
            >
              Clear Sort
            </button>
          )}
        </div>
        <div className="customers">
          {sortedCustomers.length > 0 ? (
            sortedCustomers.map((customer) => {
              const isCardEditing = editingId === customer.id;
              return (
                <CustomerCard
                  // Changing the key forces React to reset internal state cleanly
                  // when switching between view mode and edit mode
                  key={`${customer.id}-${isCardEditing}`}
                  customer={customer}
                  onDelete={handleDeleteCustomer}
                  isEditing={isCardEditing}
                  onEditClick={() => setEditingId(customer.id)}
                  onCancelEdit={() => setEditingId(null)}
                  onUpdate={handleUpdateCustomer}
                />
              );
            })
          ) : (
            <p className="no-results">No customers match your search terms.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
