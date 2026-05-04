import { useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Register.module.css";
import API from "../../api";
import { toast } from "react-toastify";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirm) {
      toast.error("Passwords do not match 💔");
      return;
    }

    try {
      const res = await API.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
      });

      toast.success("Account created successfully 🎉✨");
    } catch (err) {
      toast.error(err.response?.data?.msg || "Something went wrong 😢");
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

      <div className={styles.card}>
        <form onSubmit={handleSubmit}>
          <h2 className={styles.heading}>Create Account</h2>

          <div className={styles.formGroup}>
            <label>Full Name</label>
            <input id="name" className={styles.input} onChange={handleChange} />
          </div>

          <div className={styles.formGroup}>
            <label>Email</label>
            <input
              id="email"
              className={styles.input}
              onChange={handleChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Password</label>
            <input
              id="password"
              type="password"
              className={styles.input}
              onChange={handleChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Confirm</label>
            <input
              id="confirm"
              type="password"
              className={styles.input}
              onChange={handleChange}
            />
          </div>

          <button className={styles.button}>Register</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
