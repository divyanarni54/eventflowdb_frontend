import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  
const handleLogin = async (e) => {

  e.preventDefault();

  try {

    const response = await axios.post(
      "http://localhost:8001/auth/signin",
      {
        email,
        password
      }
    );

    console.log(response.data);

    if (response.data.status === true) {

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert("Login Successful");

      navigate("/dashboard");

    } else {

      alert(response.data.message);

    }

  } catch (error) {

    console.error(error);

    alert("Login Failed");

  }

};
  return (

    <div className="login-container">

      <form
        className="login-form"
        onSubmit={handleLogin}
      >

        <h2>EventFlow Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
        />

        <button type="submit">
          Login
        </button>

      </form>

    </div>

  );
};

export default Login;