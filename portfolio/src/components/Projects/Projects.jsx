import React from 'react'
import project from "../../data/projects.json"
import projectimg from "../Projects/project.png"
import "../Projects/Projects.css"
const Projects = () => {
  return (
    <section id='projects'>
      <h2>Projects</h2>
      <div className='project-content'>
        {project.map((item, id) => {
          return (
            <div key={id} className='projectcard'>
              <img src={projectimg} alt="project img" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {/* <ul>{item.skills.map((skill, id) => {
                <li key={id}>{skill}</li>
              })}</ul> */}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Projects
