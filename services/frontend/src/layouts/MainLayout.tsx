
import { Outlet } from "react-router";
import { Header } from "../components/header/Header";
import { Footer } from "../components/footer/Footer";
import { HeroSlider } from "../components/heroSlider/HeroSlider";

export const MainLayout = () => {
  return (
    <div>
      <Header />
      < HeroSlider/>
      <Outlet />
      <Footer />
    </div>
  );
};
