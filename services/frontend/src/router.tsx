import { createBrowserRouter } from "react-router";
import { MainLayout } from "./layouts/MainLayout";
import { AuthLayout } from "./layouts/AuthLayout";
import { Home } from "./pages/Home";
import { homeLoader } from "./pages/Home.loader";
import { Product } from "./pages/Product";
import { productLoader } from "./pages/Product.loader";
import { Chat } from "./pages/Chat";
import { chatLoader } from "./pages/Chat.loader";
import { Login } from "./pages/Login";
import { loginAction } from "./pages/Login.action";
import { Register } from "./pages/Register";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: homeLoader,
      },
      {
        path: "product/:id",
        element: <Product />,
        loader: productLoader,
      },
      {
        path: "chat",
        element: <Chat />,
        loader: chatLoader,
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: <Login />,
        action: loginAction,
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },
]);
