"use client";
import { useState } from "react";
import { API } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [form, setForm] = useState({
    phone: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    if (!form.phone) {
      alert("Enter phone");
      return;
    }

    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;

      try {
        const res = await API.post("/auth/login", {
          phone: form.phone,
          name: "User",
          role: "victim", // default
          location: {
            lat: latitude,
            lng: longitude,
          },
        });

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        alert("Login successful ✅");

        router.push("/dashboard");
      } catch (err) {
        console.log(err);
        alert("Error ❌");
      }
    });
  };

  return (
    <div style={styles.container}>
      <h2>🔐 Login</h2>

      <input
        name="phone"
        placeholder="Enter Phone"
        onChange={handleChange}
        style={styles.input}
      />

      <button onClick={handleLogin} style={styles.button}>
        Login
      </button>

      <p onClick={() => router.push("/signup")} style={{ cursor: "pointer" }}>
        New user? Signup
      </p>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    width: "300px",
    margin: "100px auto",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    background: "black",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};