import { createBrowserRouter } from 'react-router';
import { MainLayout } from './layouts/MainLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { UserLayout } from './layouts/UserLayout';
import { Home } from './pages/Home';
import { homeLoader } from './pages/Home/loader';
import { Product } from './pages/Product';
import { productLoader } from './pages/productLoader';
//import { ChatPage } from "./pages/ChatPage";
import { Chat } from './pages/Chat';
import { chatLoader } from './pages/Chat.loader';
import { Login } from './pages/Login';
import { loginAction } from './pages/Login.action';
import { Register } from './pages/Register';
import { registerAction } from './pages/Register.action';
import { MyProducts } from './pages/MyProducts';
import { Favorites } from './pages/Favorites';
import { Profile } from './pages/Profile';
import { CreateProduct } from './pages/CreateProduct';
import { createProductAction } from './pages/CreateProduct.action';
import { ProtectedLayout } from './layouts/ProtectedLayout';
import { Dashboard } from './pages/Dashboard';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: homeLoader,
      },
      {
        path: 'product/:id',
        element: <Product />,
        loader: productLoader,
      },
      {
        path: 'chat',
        element: <Chat />,
        loader: chatLoader,
      },
    ],
  },

  {
    element: <ProtectedLayout />,
    children: [
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        element: <UserLayout />,
        children: [
          {
            path: 'my-products',
            element: <MyProducts />,
          },
          {
            path: 'favorites',
            element: <Favorites />,
          },
          {
            path: 'profile',
            element: <Profile />,
          },
          {
            path: 'my-products/new',
            element: <CreateProduct />,
            action: createProductAction,
          },
          // {
          //   path: "chat",
          //   element: <ChatPage />,
          //   loader: chatLoader,
          // },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: 'login',
        element: <Login />,
        action: loginAction,
      },
      {
        path: 'register',
        element: <Register />,
        action: registerAction,
      },
    ],
  },
]);
