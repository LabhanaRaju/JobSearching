import React from 'react'
import { Link } from 'react-router-dom'
import './iconpage.css'

export default function IconPage({ setLogin ,setIcon }) {
  const handleLogout = () => {
    setLogin(false);
    setIcon(false);
  }

  return (
    <div className='ipage'>
      <nav>
        <Link to='/profile' onClick={()=>setIcon(false)}>
          <i className='bi bi-person'></i> MyProfile
        </Link>
        <Link to='/jobs' onClick={()=>setIcon(false)}>
          <i className="bi bi-briefcase"></i> MyJobs
        </Link>
        <Link to='/account/edit'  onClick={()=>setIcon(false)}>
          <i className='bi bi-pencil'></i> EditProfile
        </Link>
        <Link to='/' onClick={handleLogout}>
          <i className="bi bi-box-arrow-right"></i> LogOut
        </Link>
      </nav>
    </div>
  )
}
