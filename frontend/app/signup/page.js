"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    role: "victim",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const sendRequest = async (location) => {
    try {
      console.log("Sending data:", { ...form, location });

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          ...form,
          location,
        }
      );

      console.log("Response:", res.data);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Signup successful ✅");
      router.push("/dashboard");

    } catch (err) {
      console.error("FULL ERROR:", err);

      // 🔥 FIXED ERROR HANDLING
      if (err.response) {
        alert(
          "Server Error: " +
          (err.response.data?.error || JSON.stringify(err.response.data))
        );
      } else if (err.request) {
        alert("No response from server ❌");
      } else {
        alert("Error: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = () => {
    if (!form.name || !form.phone) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    if (!navigator.geolocation) {
      // fallback
      sendRequest({ lat: 0, lng: 0 });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;

        console.log("Location:", latitude, longitude);

        sendRequest({
          lat: latitude,
          lng: longitude,
        });
      },
      (error) => {
        console.warn("Location failed:", error);

        // 🔥 fallback still allows signup
        sendRequest({ lat: 0, lng: 0 });
      }
    );
  };

  return (
    <div style={styles.container}>
      <h2>🚨 Signup</h2>

      <input
        name="name"
        placeholder="Enter Name"
        value={form.name}
        onChange={handleChange}
        style={styles.input}
      />

      <input
        name="phone"
        placeholder="Enter Phone"
        value={form.phone}
        onChange={handleChange}
        style={styles.input}
      />

      <select
        name="role"
        value={form.role}
        onChange={handleChange}
        style={styles.input}
      >
        <option value="victim">Victim</option>
        <option value="ngo">NGO</option>
        <option value="volunteer">Volunteer</option>
      </select>

      <button onClick={handleSignup} style={styles.button} disabled={loading}>
        {loading ? "Processing..." : "Sign Up"}
      </button>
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
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  button: {
    padding: "10px",
    background: "black",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};