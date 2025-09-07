import React from "react";

const CustomerTable = ({ customers }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>  {/* new column */}
        </tr>
      </thead>
      <tbody>
        {customers.map((c) => (
          <tr key={c.id}>
            <td>{c.id}</td>
            <td>{c.name}</td>
            <td>{c.email}</td>
            <td>{c.phone}</td>  {/* display phone */}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CustomerTable;
