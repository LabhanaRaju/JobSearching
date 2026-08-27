import React from 'react'
import Search from './Search.jsx';
import './AppTopBar.css'
export default function AppTopBar() {
  return (
    <div className='appTopBar'>
        <div className='leftSection'>
          <h1>FAJ</h1>
            <i className="bi bi-briefcase"></i>
          </div>
              

          <div className='rightSection'>
             <Search />
           <i className="bi bi-chat"></i>
          </div>

    </div>
  )
}
