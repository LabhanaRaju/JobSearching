
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Welcome from './Welcome.jsx';
import Home from './Home.jsx';
import Account from './Account.jsx';
import Jobs from './Jobs.jsx';
import About from './About.jsx';
import Help from './Help.jsx';
import Profile from './Profile.jsx';
import AuthLayout from './AuthLayout.jsx';
import AppTopBar from './AppTopBar.jsx';
import IconsBar from './IconsBar.jsx';

function AppContent({setLogin,emailLetter}) {
  const [iconPage, setIcon] = useState(false);
  useEffect(()=>{
           if(emailLetter){
            localStorage.setItem("userEmailLetter",emailLetter);
           }
  },[emailLetter])

  return (
    <div className='page'>
      <div className='components'>
        <AppTopBar/>
       <IconsBar  setLogin={setLogin} setIcon={setIcon} emailLetter={emailLetter} iconPage={iconPage}/>
      </div>
      <div className='feed'>

      </div>
      <Routes>
        <Route path='/home' element={<Home />} />
        <Route path='/account' element={<Account />} />
        <Route path='/jobs' element={<Jobs />} />
        <Route path='/about' element={<About />} />
        <Route path='/help' element={<Help />} />
        <Route path='/profile' element={<Profile/>}/>
      </Routes>
    </div>
  );
}

function App() {
  const [showWelcome, setShow] = useState(localStorage.getItem('isLoggedIn') !== 'true');
  const [loginState, setLogin] = useState(() => localStorage.getItem('isLoggedIn') === 'true');
  const [emailLetter,setEmailLetter]=useState("");
  useEffect(()=>{
        const iconLetter=localStorage.getItem("userEmailLetter");
        if(iconLetter){
          setEmailLetter(iconLetter);
        }
      },[]);

  useEffect(() => {
    localStorage.setItem('isLoggedIn', loginState);
  }, [loginState]);

  useEffect(() => {

    const hasVisited = sessionStorage.getItem('hasVisited');
    if (!hasVisited) {
      setShow(true);
      sessionStorage.setItem('hasVisited', 'true');
    }
  }, []);

  return (
    <Router>
      {showWelcome?(<div className='filters'><Welcome onClose={() => setShow(false)} /></div>)
           :loginState?(<AppContent setLogin={setLogin} emailLetter={emailLetter}/>)
          :(<AuthLayout setLogin={setLogin} setEmailLetter={setEmailLetter}/>)
      }
    </Router>
  );
}

export default App;
