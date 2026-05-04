import { useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Login.module.css";
import API from "../../api";
import { toast } from "react-toastify";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);

      toast.success("Welcome back! Login successful 🎉");
    } catch (err) {
      toast.error("Invalid email or password ❌");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.row}>
        <ul>
          <li>
            <NavLink to="/login">Login</NavLink>
          </li>
          <li>
            <NavLink to="/register">Register</NavLink>
          </li>
        </ul>
      </div>

      <div className={styles["col-md-6"]}>
        <form onSubmit={handleSubmit}>
          <div className={styles["form-group"]}>
            <label>Email</label>
            <input
              id="email"
              type="email"
              className={styles["form-control"]}
              onChange={handleChange}
            />
          </div>

          <div className={styles["form-group"]}>
            <label>Password</label>
            <input
              id="password"
              type="password"
              className={styles["form-control"]}
              onChange={handleChange}
            />
          </div>

          <button className={styles["btn-primary"]}>Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
