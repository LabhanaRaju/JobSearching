import React, { useState } from 'react'
import Login from './Login'
import SignUp from './SignUp'

export default function AuthLayout({setLogin , setEmailLetter}) {
    const [isLoginPage,setLoginPage] =useState(true)
  return (
    <div>
      { isLoginPage?(<Login setLogin={setLogin} setLoginPage={setLoginPage} setEmailLetter={setEmailLetter}/>)
      :(
        <SignUp setLogin={setLogin} setLoginPage={setLoginPage}  setEmailLetter={setEmailLetter}/>
      )

      }
    </div>
  )
}
