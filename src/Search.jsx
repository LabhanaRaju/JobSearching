import React from 'react'
import "bootstrap-icons/font/bootstrap-icons.css";
import './search.css';
export default function Search() {
  return (
    <div className='searchbar'> 
    <input  className='enter' type='search' placeholder='enter'/>
    <i className='bi bi-search'></i>
    </div>
  );
}
