import React from 'react'
import emailimg from "../Contact/emailIcon.png"
import linkicon from "../Contact/linkedinIcon.png"
import "../Contact/Contact.css"
const Contact = () => {
  return (
<footer id='contact' className='contact-container'>
    <div className='contact-heading'>
        <h2 >Contact</h2>
        <p>Feel Free to Contact</p>
    </div>
    <ul className='contact-list'>
        <li className='contactlist-components'>
            <img src={emailimg} alt="email icon" />
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=nabeehaislam0@gmail.com" target="_blank">
Email Me
</a>


        </li>
        <li className='contactlist-components'>
                        <img src={linkicon} alt="linkedin icon" />
            <a href="https://www.linkedin.com/in/nabeeha-islam-4b17b3294/">https://www.linkedin.com/in/nabeeha-islam-4b17b3294/</a>
        </li>
    </ul>
</footer>
  )
}

export default Contact



