import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Register(){

    const navigate = useNavigate();


    const [user,setUser] = useState({
        name:"",
        email:"",
        password:""
    });


    const handleChange = (e)=>{

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });

    };


    const register = ()=>{

        axios.post(
            "http://localhost:5000/users/register",
            user
        )
        .then((response)=>{

            alert(response.data.message);

            // Go to login page after registration
            navigate("/login");

        })
        .catch((error)=>{

            console.log(error);

            alert("Registration Failed");

        });

    };


    return(

    <div className="form-container">

        <h1>
            📝 Register
        </h1>


        <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
        />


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
            onClick={register}
        >
            Register
        </button>


    </div>

);

}


export default Register;