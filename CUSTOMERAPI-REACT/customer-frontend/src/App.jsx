import React, { useState, useEffect } from "react";
import CustomerForm from "./components/CustomerForm";
import CustomerTable from "./components/CustomerTable";

function App() {
  const [customers, setCustomers] = useState([]);
  const [editingCustomer, setEditingCustomer] = useState(null);

  // Fetch all customers
  useEffect(() => {
    fetch("http://localhost:8080/api/customers/all")
      .then((res) => res.json())
      .then((data) => setCustomers(data))
      .catch((err) => console.error(err));
  }, []);

  // Add new customer
  const handleAdd = (newCustomer) => {
    setCustomers([...customers, newCustomer]);
  };

  // Update customer
  const handleUpdate = (updatedCustomer) => {
    setCustomers(
      customers.map((c) => (c.id === updatedCustomer.id ? updatedCustomer : c))
    );
    setEditingCustomer(null);
  };

  // Delete customer
  const handleDelete = (id) => {
    fetch(`http://localhost:8080/api/customers/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setCustomers(customers.filter((c) => c.id !== id));
      })
      .catch((err) => console.error(err));
  };

  // Clear edit mode
  const clearEdit = () => {
    setEditingCustomer(null);
  };

  return (
    <div className="container">
      <h2>{editingCustomer ? "Edit Customer" : "Add Customer"}</h2>
      <CustomerForm
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        editingCustomer={editingCustomer}
        clearEdit={clearEdit}
      />

      <h2>All Customers</h2>
      <CustomerTable
        customers={customers}
        onEdit={setEditingCustomer}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
