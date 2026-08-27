import React, { useEffect, useState } from 'react'
import './webPage.css'

export default function Descrp() {
    const [desc,changeDesc]=useState("");
    useEffect(()=>{
        fetch("/fabDescription.txt").then((response)=>response.text()).then((data)=>changeDesc(data)).catch((error)=>console.log(error));
    },[]);
  return (
    <div>
        <div className='desc1' >
            <h1 className='desc'>Please read the Descrption</h1>
        </div>
        {desc.split("\n").filter(line=>line.trim()!=="").map((line,index)=>(
               <p key={index}>{line}</p>
        ))}
    </div>
  )
}
