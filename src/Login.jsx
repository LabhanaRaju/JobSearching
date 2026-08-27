import React, { useState } from 'react';
import './login.css';

export default function Login({ setLoginPage ,setEmailLetter ,setLogin}) {
  const [loginFormData,setLoginFormData]=useState({
    email:"",
    password:""
  });
  const loginInputs=(e)=>{
    setLoginFormData({
      ...loginFormData,
      [e.target.name] :e.target.value
    })
  }
  const closeLogin = (e) => {
    e.preventDefault();
    setLoginPage(false);
  };
  const handleLogin = async (e) => {
  e.preventDefault();
try{
    const response = await fetch("http://localhost:8080/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: loginFormData.email,
        password: loginFormData.password
      }),
    });

    const entry = await response.json();

    if (!response.ok) {
      
      alert(entry.error || "Login failed");
      return;
    }

    const jwtToken = entry.jwsToken;
    const letter = entry.firstletter;
    setEmailLetter(letter);
    localStorage.setItem("JwtToken", jwtToken);
    setLoginPage(false);
    setLogin(true);

  }
  catch (error) {
    console.error("Login error:", error);
    alert("Something went wrong. Please try again later.");
  }
  
};

  return (
    <div className='fillingPage'>
    <form className='loginPage'>
      <label>
        Email:
        <input type="text" name='email' value={loginFormData.email} onChange={loginInputs}/>
      </label>
      <label> 
        Password:
        <input type="password" name='password' value={loginFormData.password} onChange={loginInputs}/>
      </label>
    
      <button className='lg' type='button' onClick={handleLogin}>LogIn</button> 
      <button className='lg' type='button' onClick={closeLogin}> SignUp</button>
    </form>
    </div>
  );
}