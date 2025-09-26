// src/components/Projects.jsx
import React from "react"
import projects from "../data/projects"

const Projects = () => {
  return (
    <section id="projects" className="p-5 bg-light">
      <h2 className="text-center mb-4">My Projects</h2>
      <div className="row">
        {projects.map((project) => (
          <div key={project.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow">
              <img 
                src={project.image} 
                className="card-img-top" 
                alt={project.title} 
              />
              <div className="card-body">
                <h5 className="card-title">{project.title}</h5>
                <p className="card-text">{project.description}</p>
                <a href="#" className="btn btn-primary">View Project</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
