import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
    const navigate = useNavigate();

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const registerUser = async () => {

        try {

            const response = await axios.post(
                "http://localhost:5000/api/auth/register",
                {
                    name,
                    email,
                    password,
                }
            );

            console.log(response.data);

           localStorage.setItem(
    "token",
    response.data.token
);

localStorage.setItem(
    "user",
    JSON.stringify(response.data.user)
);

navigate("/chat");

        } catch (error) {

            console.log(error.response);

            alert(error.response?.data?.message || "Registration Failed");
        }
    };

    return (

        <div style={{
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "#0f172a"
        }}>

            <div style={{
                width: "400px",
                background: "#1e293b",
                padding: "40px",
                borderRadius: "20px"
            }}>

                <h1 style={{
                    color: "white",
                    textAlign: "center",
                    marginBottom: "30px"
                }}>
                    Register
                </h1>

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={inputStyle}
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={inputStyle}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={inputStyle}
                />

                <button
                    onClick={registerUser}
                    style={buttonStyle}
                >
                    Register
                </button>

            </div>

        </div>
    );
};

const inputStyle = {
    width: "100%",
    padding: "15px",
    marginBottom: "20px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    fontSize: "16px"
};

const buttonStyle = {
    width: "100%",
    padding: "15px",
    borderRadius: "10px",
    border: "none",
    background: "#3b82f6",
    color: "white",
    fontSize: "18px",
    cursor: "pointer"
};

export default Register;