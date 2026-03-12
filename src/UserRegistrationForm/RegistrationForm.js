import React, { useState } from 'react';

export const RegistrationForm = () => {
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    let newErrors = {};
    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.email.match(/\S+@\S+\.\S+/)) newErrors.email = "Invalid email format";
    if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setErrors({});
    } else {
      setErrors(validationErrors);
      setSubmitted(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '20px auto' }}>
      <h2>Create Account</h2>
      {submitted && <p style={{ color: 'green' }}>Registration successful! ✅</p>}
      
      <input type="text" placeholder="First Name" onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
      {errors.firstName && <p style={{ color: 'red' }}>{errors.firstName}</p>}
      
      <input type="email" placeholder="Email" onChange={(e) => setFormData({...formData, email: e.target.value})} />
      {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
      
      <input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} />
      {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
      
      <input type="password" placeholder="Confirm Password" onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} />
      {errors.confirmPassword && <p style={{ color: 'red' }}>{errors.confirmPassword}</p>}
      
      <button type="submit">Register</button>
    </form>
  );
};
