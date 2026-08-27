import React, { useEffect, useState } from 'react'
import './achivements.css'
export default function Achivements() {
  const [achivement,setAchivement]=useState([]);
  const [input,setInput]=useState("");
  const [isEdit,setIsEdit]=useState(false);
  const [isLoads, setIsLoads]=useState(false);
  useEffect(()=>{
        const uAchived=localStorage.getItem('userAchivements');
       try{ if(uAchived && uAchived!=="undefined"){
          const Uachives=setAchivement(JSON.parse(uAchived))
          if(Array.isArray(Uachives)){
            setAchivement(Uachives)
          }
        }
        }
          catch(e){
            console.log("undefined achivements is not valid")
          }
          finally{
            setIsLoads(true);
          }
        
  },[])
  useEffect(()=>{
     if(isLoads && Array.isArray(achivement)){
      localStorage.setItem('userAchivements',JSON.stringify(achivement))
     }
  },[achivement,isLoads])
  const enters=(e)=>{
    if(e.key==="Enter"&&input.trim()!==""){
       e.preventDefault();
      setAchivement([...achivement, input.trim()]);
      setInput("");
    }
  }
  const deletes=(index)=>{
      setAchivement(achivement.filter((_,i)=>i!==index));
  }
  return (
    <div className='achive'>
      <div className='achive-set'>
        { achivement.map((a,index)=>(
          <div  key={index} className='achived-name'>
            {a}
            <button onClick={()=>deletes(index)}>x</button>
          </div>
        ))

}
      </div>
        
         <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} onKeyDown={enters}placeholder="Type your achivements"
         onFocus={() => setIsEdit(true)}
        onBlur={() => setIsEdit(false)}
        className={`skill-input ${isEdit ? "active" : ""}`} />
    </div>
  )
}
