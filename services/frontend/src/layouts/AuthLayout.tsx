import { Outlet } from "react-router";

export const AuthLayout = () => {
  return (
    <div>
      <h1>Rendering AuthLayout component</h1>
      <Outlet /> 
    </div>
  );
};
