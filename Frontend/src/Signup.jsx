import { useState, useContext } from "react";
import { MyContext } from "./MyContext";
import "./Signup.css";
function Signup() {
  const { setAuthType, setShowAuth, setUser, setIsLoggedIn } =
    useContext(MyContext);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://gippigpt-1.onrender.com/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      console.log(data);

      // if (!res.ok) {
      //   throw new Error(data.error || data.message || "Signup failed");
      // }

      // alert(data.message);
      if (!res.ok) {
        throw new Error(data.error || data.message || "Signup failed");
      }

      setUser(data.user);
      setIsLoggedIn(true);
      setShowAuth(false);

      alert("Account created successfully!");
      
    } catch (err) {
      console.log("ERROR:", err);
      alert(err.message);
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-container">
        <h1>Signup</h1>

        <form onSubmit={handleSubmit}>
          <div className="signup-input-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="signup-input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="signup-input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="signup-submit">
            Sign Up
          </button>
        </form>
        <p className="signup-login">
          Already have an account?{" "}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setAuthType("login");
            }}
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

export default Signup;
