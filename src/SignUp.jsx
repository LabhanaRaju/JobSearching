import React, { useState } from 'react';
import './signup.css';

export default function SignUp({ setLogin, setLoginPage , setEmailLetter }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirm: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/users/saveInfo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        alert(result.error || "Failed to register");
        return;
      }
      setEmailLetter(result.firstLetter);
     setLoginPage(true);
    } catch (error) {
      console.error("Error:", error);
      alert("Signup failed, please try again.");
    }
  };

  const switchToLogin = (e) => {
    e.preventDefault();
    setLoginPage(true);
  };

  return (
    <form onSubmit={handleSubmit} className='sppage'>
      <label>
        Name: 
        <input type="text" name="name" placeholder='enter your name' value={formData.name} onChange={handleChange} />
      </label>
      <label>
        Email: 
        <input type="text" name="email" placeholder='enter your email' value={formData.email} onChange={handleChange} />
      </label>
      <label>
        Password: 
        <input type="password" name="password" placeholder='enter your password' value={formData.password} onChange={handleChange} />
      </label>
      <label>
        Confirm: 
        <input type="password" name="confirm" placeholder='confirm your password' value={formData.confirm} onChange={handleChange} />
      </label>
      <div>
        <button className='submit'>Submit</button>
      </div>
      <h3>or</h3>
      <a href="/" onClick={switchToLogin}>Login</a>
    </form>
  );
}
