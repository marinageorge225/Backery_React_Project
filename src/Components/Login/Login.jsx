import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import styles from "./Login.module.css";
import API from "../../api"; // Ensure this path matches your project structure
import { toast } from "react-toastify";
import { Eye, EyeOff, Mail, Lock, LogIn } from "lucide-react";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const validateForm = () => {
    if (!form.email || !form.password) {
      toast.error("Please fill in all fields");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      toast.error("Please enter a valid email address");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Your backend route is /api/auth/login
      // Since API baseURL is /api, we use /auth/login
      const res = await API.post("/auth/login", form);

      console.log("Login Success:", res.data);

      // Store token + user info in localStorage
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }
      if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }

      toast.success(`Welcome back, ${res.data.user?.name || "User"}! 🎉`);

      // Redirect to Home
      navigate("/home");
    } catch (err) {
      console.error("Login Error:", err);
      const errorMsg =
        err.response?.data?.msg || "Invalid email or password ❌";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.row}>
        <ul>
          <li>
            <NavLink
              to="/login"
              className={({ isActive }) => (isActive ? styles.active : "")}
            >
              Login
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/register"
              className={({ isActive }) => (isActive ? styles.active : "")}
            >
              Register
            </NavLink>
          </li>
        </ul>
      </div>

      <div className={styles.card}>
        <h1 className={styles.formHeading}>Welcome Back</h1>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email Address</label>
            <div className={styles.inputWrapper}>
              <Mail className={styles.icon} size={16} />
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                className={styles.formControl}
                onChange={handleChange}
                value={form.email}
                required
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <div className={styles.labelRow}>
              <label htmlFor="password">Password</label>
              <NavLink to="/forgot-password" className={styles.forgotLink}>
                Forgot password?
              </NavLink>
            </div>
            <div className={styles.inputWrapper}>
              <Lock className={styles.icon} size={16} />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className={styles.formControl}
                onChange={handleChange}
                value={form.password}
                required
              />
              <button
                type="button"
                className={styles.visibilityToggle}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={styles.btnPrimary}
            disabled={loading}
          >
            {loading ? (
              <span className={styles.loader}></span>
            ) : (
              <>
                <LogIn size={18} />
                <span>Sign In</span>
              </>
            )}
          </button>
        </form>

        <p className={styles.loginFooter}>
          Don't have an account?{" "}
          <NavLink to="/register">Create one for free</NavLink>
        </p>
      </div>
    </div>
  );
}

export default Login;
