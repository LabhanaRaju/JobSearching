import React, { useEffect, useState } from 'react'
import "bootstrap-icons/font/bootstrap-icons.css";
import './profile.css'
import AddSkills from './AddSkills';
import Achivements from './Achivements';
import FriendsList from './FriendsList';
import Posts from './Posts';
import AddFriend from './AddFriend';
export default function Profile() {
    const [profileIcon,setProfileIcon]=useState(null);
    const [name,setName]=useState("");
    const [isEditing,setEdit]=useState(false);
    const [bio,setBio]=useState("");
    const [isEditBio,setEditBio]=useState(false);
    useEffect(()=>{
      const pic=localStorage.getItem("userPic");
      if(pic){
        setProfileIcon(pic);
      }
    },[])
    useEffect(()=>{
      if(profileIcon){
        localStorage.setItem("userPic",profileIcon);
      }
    },[profileIcon])
    useEffect(()=>{
   const uName=localStorage.getItem("uname");
   const uBio=localStorage.getItem("ubio");
    if(uName){
      setName(uName);
    }
    if(uBio){
      setBio(uBio)
    }
    },[])
    useEffect(()=>{
         if(name){
localStorage.setItem("uname",name);
         }
         if(bio){
          localStorage.setItem("ubio",bio)
         }
    },[name,bio])

    const handleImageChange=(e)=>{
        const file=e.target.files[0];
        if(file){
            const reader=new FileReader();
        reader.onload=()=>{
          setProfileIcon(reader.result);
        }
        reader.readAsDataURL(file);
      }
    
    };

  return (
    <div className='profilePage'>
        <div className='profilepic'>
            <label htmlFor="profile-upload">
                  { profileIcon ?(
                    <img src={profileIcon} alt="profilepic" />
                  )
  : (
    <i className='bi bi-person-circle default-icon'></i>
  )
               }
            </label>
            <input type="file" id="profile-upload" accept="image/*"
        onChange={handleImageChange}
        style={{ display: "none" }}/>
        <div className='userPFs'>
            <Posts/>
            <FriendsList/>
            <AddFriend/>
          </div>

        <div className='details'>
          <div className='user'>
            <input type="text" value="raju" readOnly style={{border:"none",outline:"none",color:"white",
          backgroundColor:"black"}}/>
          </div>/
          <div className='username'><input type="text"  value={name} placeholder='typeyourname'
          onChange={(e)=>setName(e.target.value)} onFocus={()=>setEdit(true)}  onBlur={()=>setEdit(false)}
          style={{border:"none",outline:"none",color:"white",borderBottom:isEditing? "1px solid grey":"none",
          backgroundColor:"black"}}/>
          </div>
          <div className='bio'>
            <textarea value={bio} placeholder='bio'
          onChange={(e)=>setBio(e.target.value)} onFocus={()=>setEditBio(true)}  onBlur={()=>setEditBio(false)}
          style={{border:"none",outline:"none",color:"white",borderBottom:isEditBio? "1px solid grey":"none",
          backgroundColor:"black",wordWrap:"break-word",whiteSpace:"pre-wrap",resize:"none"}}/>
          </div>
           <AddSkills/>
           <Achivements/>
        </div>
        </div>
    </div>
  )
}
