import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import styles from "./Register.module.css";
import API from "../../api"; // Ensure this path matches your project structure
import { toast } from "react-toastify";
import { User, Mail, Lock, UserPlus, Eye, EyeOff } from "lucide-react";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const validateForm = () => {
    if (!form.name || !form.email || !form.password || !form.confirm) {
      toast.error("All fields are required");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      toast.error("Please enter a valid email address");
      return false;
    }
    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return false;
    }
    if (form.password !== form.confirm) {
      toast.error("Passwords do not match 💔");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Your backend route is /api/auth/register
      // Since API baseURL is /api, we use /auth/register
      const res = await API.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
      });

      console.log("Registration Success:", res.data);
      toast.success(
        "Account created successfully! Redirecting to login... 🎉✨",
      );

      // Optional: Wait a moment so user can see the success message
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      console.error("Registration Error:", err);
      const errorMsg =
        err.response?.data?.msg ||
        err.response?.data?.error ||
        "Registration failed. Please try again 😢";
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
        <h1 className={styles.formHeading}>Create Account</h1>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Full Name</label>
            <div className={styles.inputWrapper}>
              <User className={styles.icon} size={16} />
              <input
                id="name"
                type="text"
                placeholder="John Doe"
                className={styles.formControl}
                onChange={handleChange}
                value={form.name}
                required
              />
            </div>
          </div>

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
            <label htmlFor="password">Password</label>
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

          <div className={styles.formGroup}>
            <label htmlFor="confirm">Confirm Password</label>
            <div className={styles.inputWrapper}>
              <Lock className={styles.icon} size={16} />
              <input
                id="confirm"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className={styles.formControl}
                onChange={handleChange}
                value={form.confirm}
                required
              />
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
                <UserPlus size={18} />
                <span>Create Account</span>
              </>
            )}
          </button>
        </form>

        <p className={styles.loginFooter}>
          Already have an account? <NavLink to="/login">Sign in here</NavLink>
        </p>
      </div>
    </div>
  );
}

export default Register;
