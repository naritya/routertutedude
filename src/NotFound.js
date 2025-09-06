import React from 'react'
import {Link} from "react-router-dom"

const NotFound = () => {
  return (
    <div>
     <span style={{fontSize:"10rem"}}> 404: Page Not Found</span>
     <h1>
      <Link to="/">Click here to get back to homepage</Link>
      </h1>
    </div>
  )
}

export default NotFound
