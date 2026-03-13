import { projects } from "../data/projects"
import { useNavigate } from "react-router-dom"

function Projects(){

  const navigate = useNavigate()

  return (

   <div style={{
  padding:"20px",
  maxWidth:"1200px",
  margin:"auto"
}}>

  <h1>Projects</h1>

  <div style={{
    display:"grid",
    gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
    gap:"20px",
    marginTop:"20px"
  }}>

        {projects.map((project)=>(

  <div
  className="card"
  key={project.id}
  onClick={() => navigate("/dpr", { state: { project: project.name } })}
  style={{
    border: "1px solid #e5e7eb",
    padding: "20px",
    borderRadius: "10px",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    transition: "transform 0.2s"
  }}
  >

            <h3>{project.name}</h3>

            <p>
  Status:
  <span style={{
    marginLeft:"8px",
    padding:"4px 8px",
    borderRadius:"6px",
    background:"#3b82f6",
    color:"white",
    fontSize:"12px"
  }}>
    {project.status}
  </span>
</p>

            <p>Start Date: {project.startDate}</p>
            <p>Location: {project.location}</p>

          </div>

        ))}

      </div>

    </div>

  )
}

export default Projects