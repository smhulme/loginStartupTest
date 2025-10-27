// Import React and ReactDOM for building the UI
import React from 'react';
import ReactDOM from 'react-dom/client';
// Import routing utilities from react-router-dom
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
// Import main stylesheet
import './main.css';

// Main App component that sets up routing
function App() {
  return (
    // BrowserRouter enables client-side routing
    <BrowserRouter>
      <main>
        {/* Define application routes */}
        <Routes>
          {/* Route for login page */}
          <Route path='/' element={<Login />} exact />
          {/* Route for profile page */}
          <Route path='/profile' element={<Profile />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

// Login component handles user login and registration
function Login() {
  // Hook for navigation between routes
  const navigate = useNavigate();
  // State for email input
  const [email, setEmail] = React.useState('');
  // State for password input
  const [password, setPassword] = React.useState('');

  // Called when Login button is clicked
  function handleLogin() {
    createAuth('PUT');
  }

  // Called when Register button is clicked
  function handleRegister() {
    createAuth('POST');
  }

  // Sends authentication request to backend
  async function createAuth(method) {
    const res = await fetch('api/auth', {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    await res.json();
    if (res.ok) {
      // Navigate to profile page on success
      navigate('/profile');
    } else {
      // Show error on failure
      alert('Authentication failed');
    }
  }

  return (
    <div>
      {/* Login form title */}
      <h1>Login</h1>
      <div>
        {/* Email input field */}
        <label>Email:</label>
        <input type='text' onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div>
        {/* Password input field */}
        <label>Password:</label>
        <input type='password' onChange={(e) => setPassword(e.target.value)} required />
      </div>
      {/* Login button, enabled only if email and password are filled */}
      <button type='submit' disabled={!(email && password)} onClick={handleLogin}>
        Login
      </button>
      {/* Register button, enabled only if email and password are filled */}
      <button type='button' disabled={!(email && password)} onClick={handleRegister}>
        Register
      </button>
    </div>
  );
}

// Profile component displays user info and handles logout
function Profile() {
  // Hook for navigation
  const navigate = useNavigate();
  // State for storing user info
  const [userInfo, setUserInfo] = React.useState('');

  // Fetch user info when component mounts
  React.useEffect(() => {
    (async () => {
      const res = await fetch('api/user/me');
      const data = await res.json();
      setUserInfo(data);
    })();
  }, []);

  // Called when Logout button is clicked
  function handleLogout() {
    fetch('api/auth', {
      method: 'DELETE',
    });
    // Navigate back to login page
    navigate('/');
  }

  return (
    <div>
      {/* Profile page title */}
      <h1>Profile</h1>
      {/* Display logged in user's email */}
      <div>Logged in as: {userInfo.email}</div>
      {/* Logout button */}
      <button type='button' onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

// Render the App component into the root DOM node
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
