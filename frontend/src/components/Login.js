import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../assets/css/Login.css";
import eventImg from "../assets/images/event1.jpg";


export default function Login({ onLogin }){

    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    const navigate = useNavigate();
    
     const [message, setMessage] = useState("");
     const [isError, setIsError] = useState(false);


    function handleSubmit(e){
        e.preventDefault();

        axios.post("http://localhost:8070/user/login", {email, password}).then((res)=>{

            alert("Login successfull");
            localStorage.setItem("user", JSON.stringify(res.data.user));
          
            localStorage.setItem("customerId", res.data.user._id); 
            onLogin(res.data.user);
            navigate("/");
        }).catch((err)=> alert("Login failed: " + err.response.data));
    }

    return(
         <div className="login-container">
          <div className="login-left">
       
        <h1 className="text-light fw-bold">Welcome to King's Regency</h1>
       
        <p className="text-light fw-lighter" style={{fontSize: "30px"}}>Join us to explore the world of events and make unforgettable memories.</p>
      </div>

      <form className="login-right" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <div className="form-group">
          <label>Email</label>
          <input type="email" value={email}
            onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input type="password" value={password}
            onChange={(e) => setPassword(e.target.value)} required />
        </div>

        <button type="submit" className="login-btn">Login</button>

        <div className="auth-footer">
          Don't have an account? <a href="/signup">Sign up</a>
        </div>
      </form>
    </div>
    );
}