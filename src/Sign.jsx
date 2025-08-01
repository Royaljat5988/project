import React, { useState } from 'react';
import './Sign.css';
import { Link, useNavigate } from 'react-router-dom'


function Sign() {

 let navigate = useNavigate()


  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

   const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'phone') {
    
      const onlyNums = value.replace(/[^0-9]/g, '');
      setFormData(prev => ({
        ...prev,
        [name]: onlyNums
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Form submitted!');
    navigate("/login")

  };


  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Register</h2>

      <label>
        Name:
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Email:
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Phone Number:
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Password:
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </label>
       <div style={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
      <button type="submit">Submit</button>
      
      <p style={{ marginTop:"15px", textAlign:"center",fontSize:"14px"}}>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </form>
  );
};

export default Sign;