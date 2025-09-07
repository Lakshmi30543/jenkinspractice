import React, { useState, useEffect } from "react";
import CustomerForm from "./components/CustomerForm";
import CustomerTable from "./components/CustomerTable";

function App() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/customers/all")
      .then(res => res.json())
      .then(data => setCustomers(data))
      .catch(err => console.error(err));
  }, []);

  const handleAdd = newCustomer => {
    setCustomers([...customers, newCustomer]);
  };

  return (
    <div className="container">
      <h2>Add Customer</h2>
      <CustomerForm onAdd={handleAdd} />
      <h2>All Customers</h2>
      <CustomerTable customers={customers} />
    </div>
  );
}

export default App;
