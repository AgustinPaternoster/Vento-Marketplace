import { Outlet } from "react-router";
import { UserSidebar } from "../components/UserSidebar";
import { SidebarProvider } from "../contexts/SidebarContext";
import { Header } from "../components/header/Header";

export const UserLayout = () => {
  return (
    <>
    <Header />
    <SidebarProvider>
      <main className="flex min-h-[calc(100vh-64px)] w-full flex-col md:flex-row">
        <UserSidebar />
        <section className="flex-1 bg-white p-6 md:p-10">
          <Outlet />
        </section>
      </main>
    </SidebarProvider>
    </>
  );
};
