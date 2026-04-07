import { useEffect } from "react";
import { useLoaderData, useNavigate } from "react-router";
import { SellerHeader } from "./components/SellerHeader";
import { SellerProducts } from "./components/SellerProducts";
import type { SellerProfileLoaderData } from "./types";
import { useAuth } from "../../contexts/AuthContext";

export const SellerProfile = () => {
  const { seller, products } = useLoaderData() as SellerProfileLoaderData;
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && seller && user.id === seller.id) {
      navigate("/my-products", { replace: true });
    }
  }, [user, seller, navigate]);

  if (!seller) {
    console.error("No seller data received from loader.");
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-slate-500">Error cargando el perfil del vendedor.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 md:py-12">
      <SellerHeader {...seller} />
      <SellerProducts products={products} sellerName={seller.name} />
    </div>
  );
};
