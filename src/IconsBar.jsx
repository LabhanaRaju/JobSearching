import React from 'react'
import './IconsBar.css'
import IconPage from './IconPage.jsx';
import JobRequests from './JobRequests.jsx';
import FriendRequest from './FriendRequest.jsx';
import Location from './Location.jsx';
import Menu from './Menu.jsx';
export default function IconsBar({iconPage,setLogin,setIcon,emailLetter}) {
  return (
   <div className="navbar">
  <div className="nav-left">
    <Menu />
  </div>
  <div className="nav-center">
    <Location />
    <FriendRequest />
    <JobRequests />
  </div>

  <div className="nav-right">
    <div className="signup">
      <button
        className="icon"
        onClick={() => setIcon(!iconPage)}
      >
        {emailLetter ? emailLetter : <i className="bi bi-person"></i>}
      </button>
    </div>

    {iconPage && (
      <IconPage
        setLogin={setLogin}
        setIcon={setIcon}
      />
    )}
  </div>

</div>

  )
}
