import { useEffect, useState } from "react";
import AvatarInitials from "../AvtarCss";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../../contexts/AuthContext";
import httpClient from "../../utils/httpClient";

export const User = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading, refreshSession } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const apiBaseUrl = (import.meta.env.VITE_API_URL ?? "/api").replace(/\/$/, "");
  const avatarUrl = user?.avatarUrl ? `${apiBaseUrl}/media/${user.avatarUrl}` : null;
  const fullName = `${user?.name ?? ""} ${user?.lastNames ?? ""}`.trim() || "User";

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const handleLogin = () => {
    navigate("/login");
  };

  const handleRegister = () => {
    navigate("/register");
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
    return (
      <button
        type="button"
        disabled
        className="rounded-md border border-slate-200 px-3 py-1.5 text-sm text-slate-500"
      >
        Loading...
      </button>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleLogin}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-slate-400"
        >
          Login
        </button>
        <button
          type="button"
          onClick={handleRegister}
          className="rounded-md bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Register
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Link to="/profile" className="flex items-center gap-2 transition hover:opacity-80">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={`${user?.name ?? "User"} avatar`}
            className="h-9 w-9 rounded-full object-cover"
          />
        ) : (
          <AvatarInitials name={fullName} size={36} />
        )}
        <span className="hidden text-sm font-medium text-slate-700 sm:inline">
          {user?.name ?? "User"}
        </span>
      </Link>
      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoggingOut ? "Cerrando..." : "Logout"}
      </button>
    </div>
  );
};
