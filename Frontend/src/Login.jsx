import { useState, useContext } from "react";
import "./Login.css";
import { MyContext } from "./MyContext";

function Login() {
    const {
    setAuthType,
    setShowAuth,
    setUser,
    setIsLoggedIn
} = useContext(MyContext);

    const [formData, setFormData] = useState({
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
        const res = await fetch("https://gippigpt-1.onrender.com/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify(formData),
        });

        const data = await res.json();

        console.log(data);

    //     if (!res.ok) {
    //         throw new Error(
    //             data.error || data.message || "Invalid email or password"
    //         );
    //     }

    //   alert(data.message);


    if (!res.ok) {
    throw new Error(
        data.error || data.message || "Invalid email or password"
    );
}

setUser(data.user);
setIsLoggedIn(true);
setShowAuth(false);

alert("Login successful!");
      setAuthType("login");
    } catch (err) {
        console.log(err);
        alert(err.message);
    }
};

    return (
        <div className="login-wrapper">
            <div className="login-container">

                <div className="login-logo">GippiGPT</div>

                <h1>Welcome back</h1>

                <p className="login-subtitle">
                    Login to continue to your GippiGPT account
                </p>

                <form onSubmit={handleSubmit}>

                    <div className="login-input-group">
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

                    <div className="login-input-group">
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

                    <button
                        type="submit"
                        className="login-submit"
                    >
                        Login
                    </button>

                </form>

                <p className="login-signup">
                    Don't have an account?{" "}

                    <a
                        href="#"
                        onClick={(e) => {
                            e.preventDefault();
                            setAuthType("signup");
                        }}
                    >
                        Signup
                    </a>
                </p>

            </div>
        </div>
    );
}

export default Login;