import "../Navbar/Navbar.css"
import { useState } from "react"
import closeIcon from "../Navbar/closeIcon.png"
import menuimg from "../Navbar/menuIcon.png"
const Navbar = () => {
  const  [menuopen, setmenuopen] = useState(false)
  return (

    <nav className="navbar">
      <a className="heading" href="/">Portfolio</a>
      <div className="menu">

 
            <img src={menuopen?closeIcon:menuimg} alt="cannot" onClick={()=>{setmenuopen(!menuopen)}}  />
          
        <ul className={`menuitems ${menuopen ? "menudisplay" : ""} ` } onClick={()=>{setmenuopen(false)}}>


          <li><a href="/">Portfolio</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
           <li><a href="#experience">Skills</a></li>

         



        </ul>
      </div>

    </nav>
  )
}

export default Navbar

