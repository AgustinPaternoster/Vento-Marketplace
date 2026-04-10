import { useLoaderData, useNavigate } from 'react-router';
import { useState } from 'react';
import type { Product } from '../../../types/searchTypes';

export const useMyPurchases = () => {
  const initialProducts = useLoaderData() as Product[];
  const [products] = useState<Product[]>(initialProducts);
  const navigate = useNavigate();

  const handleStartShopping = () => {
    navigate('/search');
  };

  return {
    products,
    handleStartShopping,
  };
};
