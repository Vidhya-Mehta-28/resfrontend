import React from 'react'
import { Link } from 'react-router-dom';

function Dashboard() {
  return (
    <>
      <div className="container">
        <div className="sidebar">
          <Link to="/">Home</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/settings">Settings</Link>
        </div>
        <div className="main-content">
          <h1>Welcome to the Dashboard!</h1>
        </div>
      </div>
    </>
  )
}

export default Dashboard
