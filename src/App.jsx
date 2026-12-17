
import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./DashboardNew";
import SetPassword from "./SetPassword";

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState("home");
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isSettingPassword, setIsSettingPassword] = useState(false);

  useEffect(() => {
    let mounted = true;

    const getLinkType = () => {
      const hashParams = new URLSearchParams(
        window.location.hash.replace(/^#/, "")
      );

      const queryParams = new URLSearchParams(window.location.search);

      return (
        hashParams.get("type") ||
        queryParams.get("type")
      );
    };

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;

      const user = session?.user ?? null;
      const linkType = getLinkType();

      // Password recovery or invitation
      if (
        user &&
        (
          event === "PASSWORD_RECOVERY" ||
          linkType === "recovery" ||
          linkType === "invite"
        )
      ) {
        setCurrentUser(user);
        setIsSettingPassword(true);
        setCheckingAuth(false);
        return;
      }

      setCurrentUser(user);

      if (user) {
        setPage("dashboard");
      } else {
        setIsSettingPassword(false);

        setPage(currentPage =>
          currentPage === "dashboard" ? "home" : currentPage
        );
      }

      // INITIAL_SESSION also completes the initial loading
      if (event === "INITIAL_SESSION") {
        setCheckingAuth(false);
      }

      if (event === "SIGNED_OUT") {
        setIsSettingPassword(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    setIsSettingPassword(false);
    setPage("dashboard");
  };

  const handlePasswordComplete = () => {
    setIsSettingPassword(false);

    window.history.replaceState(
      {},
      document.title,
      window.location.pathname
    );

    setPage("dashboard");
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    setCurrentUser(null);
    setIsSettingPassword(false);
    setPage("login");
  };

  if (checkingAuth) {
    return (
      <div style={loadingStyle}>
        Loading FitTrack...
      </div>
    );
  }

  if (isSettingPassword && currentUser) {
    return (
      <SetPassword onComplete={handlePasswordComplete} />
    );
  }

  if (page === "login") {
    return (
      <Login
        onLogin={handleLogin}
        onBack={() => setPage("home")}
        onRegister={() => setPage("register")}
      />
    );
  }

  if (page === "register") {
    return (
      <Register
        onRegister={() => setPage("login")}
        onBack={() => setPage("home")}
      />
    );
  }

  if (page === "dashboard" && currentUser) {
    return <Dashboard onLogout={handleLogout} />;
  }

  return (
    <div style={homeStyle}>
      <header style={headerStyle}>
        <h1 style={{ color: "#ff3030", fontSize: "32px" }}>
          FITTRACK
        </h1>

        <div>
          <button
            style={navButtonStyle}
            onClick={() => setPage("login")}
          >
            LOGIN
          </button>

          <button
            style={navButtonStyle}
            onClick={() => setPage("register")}
          >
            REGISTER
          </button>
        </div>
      </header>

      <main style={heroStyle}>
        <h1 style={{ fontSize: "55px", marginBottom: "10px" }}>
          BUILD YOUR BODY
        </h1>

        <h2 style={{ color: "#ff3030", fontSize: "30px" }}>
          TRANSFORM YOUR LIFE
        </h2>

        <p style={{ fontSize: "18px", color: "#ddd" }}>
          Welcome to FitTrack Gym Membership and Fitness
          Management System!
        </p>

        <button
          style={joinButtonStyle}
          onClick={() => setPage("login")}
        >
          JOIN NOW
        </button>
      </main>
    </div>
  );
}

const loadingStyle = {
  minHeight: "100vh",
  background: "#101010",
  color: "white",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "Arial"
};

const homeStyle = {
  minHeight: "100vh",
  backgroundImage:
    "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.85)), url('/images/athlete.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  color: "white",
  fontFamily: "Arial, sans-serif"
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 6%",
  background: "rgba(0,0,0,0.7)"
};

const navButtonStyle = {
  background: "transparent",
  color: "white",
  border: "2px solid #ff3030",
  padding: "12px 22px",
  marginLeft: "10px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold"
};

const heroStyle = {
  minHeight: "75vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  padding: "25px"
};

const joinButtonStyle = {
  background: "#ed2020",
  color: "white",
  padding: "16px 45px",
  border: "none",
  borderRadius: "7px",
  fontSize: "18px",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "20px"
};

export default App;