import React from 'react'
import "../HeroSection/Hero.css"
import heroimg from "../HeroSection/heroImage.png"
const Hero = () => {
  return (
   <section className='container-herosection'>
    <div className='content'>
        <h1 className='title'>Hi! I'm Nabeeha</h1>
        <p className='desc'>I'm a beginner level full stack developer using React and Node.js . Reach out if you want to know more </p>
        <a className='contact' href="mailto:nabeehaislam0@gmail.com">Contact Me</a>
    </div>
  
<img className='heroimg' src={heroimg} alt="cannot" />
      <div className='topblur'/>
      <div className='bottomblur'/>

      
   </section>
  )
}

export default Hero
