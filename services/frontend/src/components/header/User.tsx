import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../contexts/AuthContext";
import httpClient from "../../utils/httpClient";

export const User = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading, refreshSession } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const apiBaseUrl = (import.meta.env.VITE_API_URL ?? "/api").replace(/\/$/, "");
  const avatarUrl = user?.avatarUrl ? `${apiBaseUrl}/media/${user.avatarUrl}` : null;

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const handleLogin = () => {
    navigate("/login");
  };

  const handleRegister = () => {
    navigate("/register");
  };

  const handleMyProducts = () => {
    navigate("/my-products");
  };

  const handleFavorites = () => {
    navigate("/favorites");
  };

  const handleProfile = () => {
    navigate("/profile");
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await httpClient.post("/auth/logout");
      await refreshSession();
      navigate("/");
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (isLoading) {
    return <button type="button" disabled>Loading...</button>;
  }

  if (!isAuthenticated) {
    return (
      <div style={{ display: "flex", gap: "8px" }}>
        <button type="button" onClick={handleLogin}>
          Login
        </button>
        <button type="button" onClick={handleRegister}>
          Register
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={`${user?.name ?? "User"} avatar`}
          style={{ width: "36px", height: "36px", borderRadius: "50%", objectFit: "cover" }}
        />
      ) : null}
      <details style={{ position: "relative" }}>
        <summary style={{ cursor: "pointer", userSelect: "none" }}>{user?.name ?? "User"}</summary>
        <div
          style={{
            position: "absolute",
            right: 0,
            marginTop: "6px",
            minWidth: "150px",
            border: "1px solid currentColor",
            borderRadius: "6px",
            padding: "6px",
            background: "white",
            color: "black",
            zIndex: 20,
          }}
        >
          <button
            type="button"
            onClick={handleMyProducts}
            style={{ display: "block", width: "100%", textAlign: "left" }}
          >
            Mis productos
          </button>
          <button
            type="button"
            onClick={handleFavorites}
            style={{ display: "block", width: "100%", textAlign: "left" }}
          >
            Mis favoritos
          </button>
          <button
            type="button"
            onClick={handleProfile}
            style={{ display: "block", width: "100%", textAlign: "left" }}
          >
            Perfil
          </button>
        </div>
      </details>
      <button type="button" onClick={handleLogout} disabled={isLoggingOut}>
        {isLoggingOut ? "Logging out..." : "Logout"}
      </button>
    </div>
  );
};