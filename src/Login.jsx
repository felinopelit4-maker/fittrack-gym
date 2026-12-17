
import { useState } from "react";
import { supabase } from "./supabaseClient";

function Login({ onLogin, onBack, onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      alert("Please enter your email and password!");
      return;
    }
    
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password
      });

      if (error) {
        alert(error.message);
        return;
      }

      alert("Login successful! Welcome to FitTrack.");
      onLogin(data.user);

    } catch (error) {
      alert(error.message || "Unable to log in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <form style={cardStyle} onSubmit={handleLogin}>
        <h1 style={{ color: "#ff2525" }}>FITTRACK</h1>
        <h2>Member Login</h2>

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

        <button
          type="submit"
          style={buttonStyle}
          disabled={loading}
        >
          {loading ? "LOGGING IN..." : "LOGIN"}
        </button>

        <p style={{ color: "#aaa" }}>
          Welcome back to FitTrack!
        </p>

        <button type="button" onClick={onRegister} style={backButtonStyle}>
          CREATE AN ACCOUNT
        </button>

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
  width: "100%",
  padding: "11px",
  marginTop: "10px",
  background: "transparent",
  color: "white",
  border: "1px solid #555",
  borderRadius: "7px",
  cursor: "pointer"
};

export default Login;