import React, { useState } from 'react'
import'./Welcome.css'

export default function Welcome({onClose}) {
  const [hideV,sethide]=useState(false);
    const hide=()=>{
         sethide(true);
         setTimeout(
             ()=>{onClose();},1000
         );
        };
  return (
    <div className={`welcome ${hideV?"slideOut":"slideIn"}`}>
      <div className='text'>
         <h1>Faj Welcomes You</h1>
      </div>
      <div className='image'>
        <img style={{width:120 }}src='./welcome.gif' alt="cute bay welcomes you"></img>
      </div>
        <button className='into'  onClick={hide} >X</button>
    </div>
  )
}
