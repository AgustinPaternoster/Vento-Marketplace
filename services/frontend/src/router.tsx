import { createBrowserRouter, Outlet } from 'react-router';
import { MainLayout } from './layouts/MainLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { UserLayout } from './layouts/UserLayout';
import { Home, homeLoader } from './pages/Home';
import { Product } from './pages/Product';
import { productLoader } from './pages/productLoader';
import { Search } from './pages/Search';
import { searchLoader } from './pages/searchLoader';
import { Login, loginAction } from './pages/Login';
import { Register } from './pages/Register/Register';
import { registerAction } from './pages/Register/Register.action';
import { MyProducts, myProductsLoader } from './pages/MyProducts';
import { Favorites, favoritesLoader } from './pages/Favorites';
import { Profile } from './pages/Profile';
import { CreateProduct, createProductAction } from './pages/CreateProduct';
import { ProtectedLayout } from './layouts/ProtectedLayout';
import { Dashboard } from './pages/Dashboard';
import { ChatPage } from './pages/ChatPage';
import { TermsAndConditions } from './pages/TermsAndConditions/TermsAndConditions';
import { About } from './pages/About/About';
import { HowItWorks } from './pages/HowItWorks/HowItWorks';
import { ScrollToTop } from './components/ScrollToTop';
import { Help } from './pages/Help';
import { Rules } from './pages/Rules';
import { SafetyTips } from './pages/SafetyTips';
import { sellerLoader } from './pages/sellerLoader';
import { SellerProfile } from './pages/SellerProfile';

const GlobalScrollWrapper = () => (
  <>
    <ScrollToTop />
    <Outlet />
  </>
);

export const router = createBrowserRouter([
  {
    element: <GlobalScrollWrapper />,
    children: [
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
        path: 'search',
        element: <Search />,
        loader: searchLoader,
      },
      {
          path: "user/:id",
          element: <SellerProfile />,
          loader: sellerLoader,
      },
    ],
  },
  {
    path: '/terms',
    element: <TermsAndConditions />
  },
  {
    path: '/about',
    element: <About />
      
  },
  {
    path: '/howitworks',
    element: <HowItWorks />
  },
  {
    path: '/help',
    element: <Help />
  },
  {
    path: '/safetytips',
    element: <SafetyTips />
  },
  {
    path: '/rules',
    element: <Rules />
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
            loader: myProductsLoader,
          },
          {
            path: 'favorites',
            element: <Favorites />,
            loader: favoritesLoader,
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
          {
            path: "chat",
            element: <ChatPage />,
          },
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
    ]
  }
  ]
}
]);
