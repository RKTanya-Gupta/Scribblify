import React, {useState} from 'react'
import { useNavigate , Link } from "react-router-dom";
import { Container, Button } from 'react-bootstrap'


function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await fetch("http://127.0.0.1:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("token", data.token);
      alert("Login Successfully");
      window.dispatchEvent(new Event("storage"));
      console.log(data);
      navigate("/home");
    } else {
      alert(data.message);
    }
  };

  return (
    <>
    <Container fluid className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh", backgroundColor : "#312f33" ,background: "linear-gradient(to bottom, #1e3a8a, #1d4ed8)" }}>

      <div className='d-flex flex-column bg-light p-5 gap-3 border-2 rounded-4  ' style={{ 
          boxShadow: "0 4px 50px rgba(0, 0, 0, 0.7)", 
          transition: "box-shadow 0.3s ease"
        }}>

        <h1 className='text-center fw-bold fs-1'>Login</h1>

        <form className='d-flex flex-column gap-4 ' onSubmit={handleLogin}>

          <div  className='d-flex flex-column '>
            <label className=" fw-bold mb-1" htmlFor="user" >Username</label>
            <input type="text" className= "user border-0 rounded-3 px-2 py-1" style={{backgroundColor: "#e5e7eb", boxShadow: "none", outline: "none"  }} placeholder="Enter your username" value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>
          
          <div  className='d-flex flex-column '>
            <label className=' fw-bold mb-1' htmlFor="pass">Password</label>
            <input type="password" className='pass border-0 rounded-3 px-2 py-1 ' style={{backgroundColor: "#e5e7eb", boxShadow: "none", outline: "none" }} placeholder='Enter your password' value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>

          <div className='d-flex justify-content-between ' >
            <Button className='bg-dark px-3 ' type="submit">Login</Button>
            <Button className='bg-dark px-3' type="button" onClick={()=>navigate("/signup")}>Signup</Button>
          </div>

        </form>

        <div>
          <Link to="/forgot-password" style = {{textDecoration : "none"}}>Forgot Password</Link>
        </div>
        

      </div>

        
      </Container>
    </>
  )
}

export default Login