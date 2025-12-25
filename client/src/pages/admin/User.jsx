import React from 'react'
import Navbar from './adminlayout/Navbar'
import Sidebar from './adminlayout/Sidebar'

const User = () => {
  return (
    <div className="dashboard">
      <Navbar />
      <Sidebar/>
      <div className="dashboard-content">
        <h1>User</h1>
      </div>
    </div>
  )
}

export default User
