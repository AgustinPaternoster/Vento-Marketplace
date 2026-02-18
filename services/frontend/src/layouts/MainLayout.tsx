
import { Outlet } from "react-router";
import { Header } from "../components/header/Header";

export const MainLayout = () => {
  return (
    <div>
      <Header />

      <Outlet />

      <footer style={{ textAlign: "center", padding: "15px", fontSize: "0.9rem" }}>
        <p style={{ margin: 0 }}>&copy; 2026 - Vento</p>
      </footer>
    </div>
  );
};
