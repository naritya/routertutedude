import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <div style={{display:"flex",
        justifyContent: "space-between",
        backgroundColor: "pink",
        width: "100%"
        
       
    }}>
    <img src="https://tse4.mm.bing.net/th/id/OIP.2ad9pCBjcJy23gDNqrJu-gHaGP?pid=Api&P=0&h=180" 
    style={{height:"3rem", width:"4rem", marginLeft:"2rem"}} />
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginRight:"2rem"}}>
     <span style={{marginRight:"6rem", fontSize:"1.5rem", textDecoration:"none"}}> <NavLink to="/" >Home</NavLink> </span>
      <span style={{marginRight:"6rem", fontSize:"1.5rem"}}> <NavLink to="/aboutus" >About Us</NavLink></span>
         <span style={{width:"6rem", fontSize:"1.5rem"}}><NavLink to="/userinfo/1">UserInfo</NavLink></span>
        </div>
        
    </div>
  )
}

export default Header
