import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()

    if(email === "test@test.com" && password === "123456"){
      navigate("/projects")
    } else {
      setError("Invalid email or password")
    }
  }

  return (

    <div style={{
      minHeight:"calc(100vh - 70px)",
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      padding:"20px"
    }}>

      <form onSubmit={handleLogin} style={{
        border:"1px solid #ddd",
        padding:"30px",
        borderRadius:"8px",
        width:"300px",
        background:"#fff",
        boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
      }}>

        <h2 style={{marginBottom:"15px"}}>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          style={{width:"100%", padding:"10px", marginBottom:"10px"}}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          style={{width:"100%", padding:"10px", marginBottom:"10px"}}
        />

        {error && <p style={{color:"red"}}>{error}</p>}

        <button style={{
          width:"100%",
          padding:"10px",
          background:"#2563eb",
          color:"white",
          border:"none",
          borderRadius:"5px",
          cursor:"pointer"
        }}>
          Login
        </button>

      </form>

    </div>

  )
}

export default Login