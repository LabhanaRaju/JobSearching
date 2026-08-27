import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import './menu.css';

function Menu() {
  const [open, setOpen] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []); 

  const hideBar = () => {
    setOpen(prev => !prev);
  };

  const slideClassNames = `slide ${hasMounted ? 'transition-enabled' : ''} ${open ? 'open' : ''}`;

  return (
    <>
      <div className="menu1">
        <button onClick={hideBar}>
          <i className="bi bi-list"></i>
        </button>
      </div>

      <div className={slideClassNames}>
        <nav>
          <Link to="/home" onClick={hideBar}>Home</Link>
          <Link to="/account" onClick={hideBar}>Account</Link>
          <Link to="/jobs" onClick={hideBar}>Jobs</Link>
          <Link to="/about" onClick={hideBar}>About</Link>
          <Link to="/help" onClick={hideBar}>Help</Link>
        </nav>
      </div>
    </>
  );
}

export default Menu;
