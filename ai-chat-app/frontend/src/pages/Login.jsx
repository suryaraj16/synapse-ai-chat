import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const loginUser = async () => {

        try {

            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                {
                    email: email.trim(),
                    password: password.trim(),
                }
            );

            localStorage.setItem(
    "token",
    response.data.token
);

localStorage.setItem(
    "user",
    JSON.stringify(response.data.user)
);

            alert("Login Success");

            navigate("/chat");

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Login Failed"
            );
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
                    Login
                </h1>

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
                    onClick={loginUser}
                    style={buttonStyle}
                >
                    Login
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

export default Login;