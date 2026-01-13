import "../login/Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const defaultUser = {
    username: "Logi",
    password: "Logi123",
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      username === defaultUser.username &&
      password === defaultUser.password
    ) {
      localStorage.setItem("auth", "true");
      alert("Login Successful!");
      navigate("/");
    } else {
      localStorage.setItem("auth", "false");
      alert("Incorrect Username or Password");
    }
  };

  return (
    <div className="container cont">
      <div className="container login-container w-50 border p-4">
        <div className="text-center logo">
          <h1 className="Header">🛒 Big Basket</h1>
        </div>
        <div className="mb-4 text-center">
          <h2>Login</h2>
        </div>

        <form onSubmit={handleLogin}>
          <div className="m-2">
            <label className="mb-2">Username</label>
            <input
              type="text"
              placeholder="Username"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="m-2">
            <label className="mb-2">Password</label>
            <input
              type="password"
              placeholder="Password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary form-control my-3">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
