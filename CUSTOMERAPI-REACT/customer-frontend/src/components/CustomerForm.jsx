import React, { useState, useEffect } from "react";

const CustomerForm = ({ onAdd, onUpdate, editingCustomer, clearEdit }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // When editingCustomer changes, fill the form
  useEffect(() => {
    if (editingCustomer) {
      setName(editingCustomer.name);
      setEmail(editingCustomer.email);
      setPhone(editingCustomer.phone);
    }
  }, [editingCustomer]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingCustomer) {
      // Update existing customer
      fetch(`http://localhost:2004/api/customers/${editingCustomer.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone }),
      })
        .then((res) => res.json())
        .then((data) => {
          onUpdate(data); // notify parent
          clearForm();
        })
        .catch((err) => console.error(err));
    } else {
      // Add new customer
      fetch("http://localhost:2004/api/customers/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone }),
      })
        .then((res) => res.json())
        .then((data) => {
          onAdd(data); // notify parent
          clearForm();
        })
        .catch((err) => console.error(err));
    }
  };

  const clearForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    if (clearEdit) clearEdit(); // reset editing mode in parent
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />
      <button type="submit">
        {editingCustomer ? "Update Customer" : "Add Customer"}
      </button>
      {editingCustomer && (
        <button type="button" onClick={clearForm}>
          Cancel
        </button>
      )}
    </form>
  );
};

export default CustomerForm;
