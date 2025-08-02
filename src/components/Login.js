import React from 'react';
import './Login.css'; // Make sure this file exists in the same folder

function Login() {
  return (
    <div className="login-container">
      <h1>Login Page</h1>
      <p>Please enter your credentials to log in.</p>
      <form className="login-form">
        <input type="text" placeholder="Username" required />
        <input type="password" placeholder="Password" required />

        <button type="submit">Login</button>

        <div className='bottom-buttons'>
        <button type="button" onClick={() => alert('Forgot Password?')}>Forgot Password?</button>
        <button type="button" onClick={() => alert('Sign Up')}>Sign Up</button>
        </div>

      </form>
    </div>
  );
}

export default Login;
