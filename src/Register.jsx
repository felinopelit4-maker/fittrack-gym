
  import { useState } from "react";
  import { supabase } from "./supabaseClient";

  function Register({ onRegister, onBack }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
      e.preventDefault();

      if (!name.trim() || !email.trim() || !password || !confirmPassword) {
        alert("Please fill in all fields!");
        return;
      }

      if (password.length < 6) {
        alert("Password must be at least 6 characters!");
        return;
      }

      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      setLoading(true);

      try {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim().toLowerCase(),
          password,
          options: {
            data: {
              full_name: name.trim()
            }
          }
        });

        if (error) {
          alert(error.message);
          return;
        }

        if (data.session) {
          alert("Registration successful! Please login.");
        } else {
          alert("Registration successful! Please check your email to confirm your account, then log in.");
        }

        onRegister();

      } catch (error) {
        alert(error.message || "Unable to register. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    return (
      <div style={pageStyle}>
        <form style={cardStyle} onSubmit={handleRegister}>
          <h1 style={{ color: "#ff2525" }}>FITTRACK</h1>
          <h2>Create Account</h2>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            style={inputStyle}
          />

          <button
            type="submit"
            style={buttonStyle}
            disabled={loading}
          >
            {loading ? "REGISTERING..." : "REGISTER"}
          </button>

          <p style={{ color: "#aaa" }}>Join FitTrack today!</p>

          <button type="button" onClick={onBack} style={backButtonStyle}>
            BACK TO HOME
          </button>
        </form>
      </div>
    );
  }

  const pageStyle = {
    background: "#101010",
    color: "white",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial"
  };

  const cardStyle = {
    background: "#1c1c1c",
    padding: "40px",
    borderRadius: "15px",
    width: "320px",
    textAlign: "center"
  };

  const inputStyle = {
    width: "100%",
    padding: "13px",
    margin: "10px 0",
    boxSizing: "border-box",
    background: "#292929",
    border: "1px solid #444",
    borderRadius: "7px",
    color: "white"
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    marginTop: "15px",
    background: "#ed2020",
    color: "white",
    border: "none",
    borderRadius: "7px",
    fontWeight: "bold",
    cursor: "pointer"
  };

  const backButtonStyle = {
    background: "transparent",
    color: "white",
    border: "1px solid #555",
    padding: "10px",
    borderRadius: "7px",
    cursor: "pointer",
    marginTop: "10px"
  };

  export default Register;