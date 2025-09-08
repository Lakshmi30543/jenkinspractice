import React, { useState } from "react";

const CustomerForm = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState(""); // new state

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:2004/api/customers/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone }), // send phone
    })
      .then(res => res.json())
      .then(data => {
        onAdd(data);
        setName("");
        setEmail("");
        setPhone(""); // reset
      })
      .catch(err => console.error(err));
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
      <button type="submit">Add Customer</button>
    </form>
  );
};

export default CustomerForm;
