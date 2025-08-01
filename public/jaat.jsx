import React, { useState } from "react";

function Footer() {
  const [name, setName] = useState("");       
  const [allNames, setAllNames] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault(); 
    if (name.trim() !== "") {
      setAllNames([...allNames, name]);
      setName(""); 
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Add Name</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button type="submit">Submit</button>
      </form>

      <h3>Submitted Names:</h3>
      <ul>
        {allNames.map((n, index) => (
          <li key={index}>{n}</li>
        ))}
      </ul>
    </div>
  );
}

export default Footer;
