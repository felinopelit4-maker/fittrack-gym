
import { useState } from "react";
import { supabase } from "./supabaseClient";

function SetPassword({ onComplete }) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSetPassword = async (e) => {
    e.preventDefault();

    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password: password
      });

      if (error) {
        alert(error.message);
        return;
      }

      alert("Password successfully created!");
      onComplete();
    } catch (error) {
      alert(error.message || "Unable to set password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <form style={cardStyle} onSubmit={handleSetPassword}>
        <h1 style={{ color: "#ff2525" }}>FITTRACK</h1>
        <h2>Create Your Password</h2>

        <input
          type="password"
          placeholder="New Password"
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

        <button type="submit" style={buttonStyle} disabled={loading}>
          {loading ? "SAVING..." : "SAVE PASSWORD"}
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

export default SetPassword;