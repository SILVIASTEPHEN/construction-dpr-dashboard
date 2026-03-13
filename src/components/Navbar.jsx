import { Link } from "react-router-dom"
import { useState } from "react"

function Navbar(){

  const [darkMode, setDarkMode] = useState(false)

  const toggleMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)

    if(newMode){
      document.body.classList.add("dark")
    } else {
      document.body.classList.remove("dark")
    }
  }

  return(

    <div style={{
      background:"#1e293b",
      color:"white",
      padding:"15px 20px",
      display:"flex",
      justifyContent:"space-between",
      alignItems:"center",
      flexWrap:"wrap",
      width:"100%",
      boxSizing:"border-box"
    }}>

      <h2 style={{margin:0}}>Construction DPR</h2>

      <div style={{
        display:"flex",
        gap:"20px",
        marginTop:"5px",
        flexWrap:"wrap",
        alignItems:"center"
      }}>

        <Link to="/projects" style={{color:"white", textDecoration:"none"}}>
          Projects
        </Link>

        <Link to="/" style={{color:"white", textDecoration:"none"}}>
          Logout
        </Link>

        <button
          onClick={toggleMode}
          style={{
            padding:"5px 10px",
            border:"none",
            borderRadius:"5px",
            cursor:"pointer"
          }}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

      </div>

    </div>

  )
}

export default Navbar