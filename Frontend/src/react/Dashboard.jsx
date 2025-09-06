import React from 'react'

const Dashboard = () => {
  const handleLogout = async () => {
    try {
      await fetch('http://localhost:4000/api/logout', {
        method: 'POST',
        credentials: 'include' // If sessions/cookies are used
      });
      // Optionally clear any local/session storage if using tokens
      // localStorage.removeItem('token'); 
      window.location = '/'; // Redirect to login or home page
    } catch (error) {
      alert("Logout failed");
    }
  };

  return (
    <div>
      Loading...
      <button style={{ fontSize:"large", padding:"12px",marginLeft: "65rem"}} onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Dashboard
