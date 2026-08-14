import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Login(){

    const navigate = useNavigate();


    const [user,setUser] = useState({
        email:"",
        password:""
    });


    const handleChange = (e)=>{

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });

    };


    const login = ()=>{

        axios.post(
            "http://localhost:5000/users/login",
            user
        )
        .then((response)=>{

            alert(response.data.message);


            // Save token
            localStorage.setItem(
                "token",
                response.data.token
            );


            // Go to home page
            navigate("/");

        })
        .catch((error)=>{

            console.log(error);

            alert("Login Failed");

        });

    };


    return(

    <div className="form-container">

        <h1>
            🔐 Login
        </h1>


        <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
        />


        <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
        />


        <button
            className="btn"
            onClick={login}
        >
            Login
        </button>


    </div>

);

}


export default Login;