import React, {useState} from 'react'
import { useNavigate ,Link } from "react-router-dom";
import { Container, Button } from 'react-bootstrap'

function Signup() {

  const [username, setUsername] = useState("");
  const [email , setemail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  

  const handleSignup = async (e) => {
    e.preventDefault();

    const res = await fetch("http://127.0.0.1:5000/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password , email }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Signup successful! Please login.");
      navigate("/login");
    } else {
      alert(data.message);
    }
  };
  

  return (
    <>
    <Container fluid className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh", background: "linear-gradient(to bottom, #1e3a8a, #1d4ed8)" }}>

      <div className='d-flex flex-column bg-light px-5 p-4 gap-3 border-2 rounded-4  '>

        <h1 className='text-center fw-bold fs-1'>Signup</h1>

        <form className='d-flex flex-column gap-4 ' onSubmit={handleSignup}>

          <div  className='d-flex flex-column '>
            <label className=" fw-bold mb-1" htmlFor="user" >Username</label>
            <input type="text" className= "user border-0 rounded-3 px-2 py-1" style={{backgroundColor: "#e5e7eb", boxShadow: "none", outline: "none"  }} placeholder="Enter your username" value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>

          <div  className='d-flex flex-column '>
            <label className=" fw-bold mb-1" htmlFor="email" >Email</label>
            <input type="email" className= "email border-0 rounded-3 px-2 py-1" style={{backgroundColor: "#e5e7eb", boxShadow: "none", outline: "none"  }} placeholder="Enter your email" value={email} onChange={(e) => setemail(e.target.value)} />
          </div>
          
          <div  className='d-flex flex-column '>
            <label className=' fw-bold mb-1' htmlFor="pass">Password</label>
            <input type="password" className='pass border-0 rounded-3 px-2 py-1 ' style={{backgroundColor: "#e5e7eb", boxShadow: "none", outline: "none" }} placeholder='Enter your password' value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>



          <div className='d-flex justify-content-between ' >
            <Button className='bg-dark px-3 ' type="submit">Signup</Button>
            <Button className='bg-dark px-4' type="button" onClick={()=>navigate("/login")}>Login</Button>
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

export default Signup