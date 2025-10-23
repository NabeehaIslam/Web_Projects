import "../About/About.css"
import aboutimg from "../About/aboutImage.png"
import img1 from "../About/cursorIcon.png"
import img2 from "../About/serverIcon.png"
import img3 from "../About/uiIcon.png"
const About = () => {
  return (
    <section id="about" >
      <div className="about">
        <h1 className="heading-about">About</h1>
        <div className="all">
          <img className='aboutimg' src={aboutimg} alt="cannot" />
          <ul className="aboutme">
            <li className="about-list-items">
              <img src={img1} alt="cannot" className="images" />
              <div>
                <h3>Front End Developer</h3>
                <p>I'm a front end developer with experience in buidling responsive and optimized websites</p>
              </div>
            </li>
            <li className="about-list-items">
              <img src={img2} alt="cannot" className="images" />
              <div>
                <h3>Back End Developer</h3>
                <p>I'm a begineer backend developer with experince in working with database and APIs </p>
              </div>

            </li>
            <li className="about-list-items">
              <img src={img3} alt="cannot" className="images" />
              <div>
                <h3>UI Designer</h3>
                <p>I'm a UI designer with experience of creating aesthetic web designs </p>
              </div>

            </li>
          </ul>
        </div>

      </div>
    </section>

  )
}

export default About
