import React from 'react'
import figmaimg from "../Experience/figma.png"
import htmlimg from "../Experience/html.png"
import mongodbimg from "../Experience/mongodb.png"
import nodeimg from "../Experience/node.png"
import reactimg from "../Experience/react.png"
import cssimg from "../Experience/css.png"
import javaimg from "../Experience/java.png"
import "../Experience/Experience.css"

const Experience = () => {
  return (
    <section id='experience'>
      <h2 className='heading-skills'>Skills</h2>
      <div className="allskills">
        <div className='skills'>
        <div className='img-container'>  <img src={figmaimg} alt="figma img" /></div>
        
             <h3>Figma</h3>
        </div>
        <div className='skills'>
          <div className='img-container'> <img src={htmlimg} alt="html img" /></div>
         
          <h3>Html</h3>
        </div>
        <div className='skills'>
        <div className='img-container'><img src={mongodbimg} alt="mongodb img" /></div>
          
            <h3>MongoDB</h3>
        </div>
        <div className='skills'>
         <div className='img-container'>  <img src={nodeimg} alt="node img" /></div>
        
           <h3>Node</h3>
        </div>
        <div className='skills'>
         <div className='img-container'> <img src={reactimg} alt="react img" /> </div>
         
           <h3>React</h3>
        </div>
        <div className='skills'>
        <div className='img-container'> <img src={cssimg} alt="css img" /></div>
         
            <h3>CSS</h3>
        </div>
        <div className='skills'>
       <div className='img-container'>    <img src={javaimg} alt="javascript img" /></div>
      
             <h3>JavaScript</h3>
        </div>
      </div>

    </section>
  )
}

export default Experience
