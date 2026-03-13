import React, { useState } from 'react';
import './style.css';

const Registration = () => {
  const [formData, setFormData] = useState({
    
    fullName: '',
    id: '',
    gender: '',
    email: '', 
    contact: '',
    
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const existingRegistrations = JSON.parse(localStorage.getItem('courseRegistrations')) || [];
    
    const newRegistration = {
      ...formData,
      id: Math.floor(Math.random() * 900000) + 100000,
      registeredAt: new Date().toLocaleString(),
    };
    
    existingRegistrations.push(newRegistration);
    
    localStorage.setItem('courseRegistrations', JSON.stringify(existingRegistrations));
    
    console.log('Registration saved:', newRegistration);
    alert('Registration submitted successfully and saved!');
    
    setFormData({
    
    fullName: '',
    id: '',
    gender: '',
    email: '', 
    contact: '',
    
    
    });
  };

  return (
    <div className="registration-container">
      <div className="registration-card">
        <h1>Course Registration</h1>
        <form onSubmit={handleSubmit} className="registration-form">
          <div className="form-group">
            <label htmlFor="fullName">Full Name </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>
<div className="form-group">
            <label htmlFor="Id">Id </label>
            <input
              type="tel"
              id="id"
              name="id"
              value={formData.id}
              onChange={handleChange}
              required
              placeholder="Enter your Id number"
            />
          </div>
          <div className="form-group">
            <label htmlFor="gender">Gender </label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email ID </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>

        

          <div className="form-group">
            <label htmlFor="contact">Contact </label>
            <input
              type="text"
              id="contact"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              required
              placeholder="Enter your contact"
            />
          </div>

          

          

          <button type="submit" className="submit-btn">Register</button>
        </form>
      </div>
    </div>
  );
};

export default Registration;
