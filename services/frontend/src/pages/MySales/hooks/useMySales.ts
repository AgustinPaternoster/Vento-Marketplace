import { useLoaderData, useNavigate } from 'react-router';
import { useState } from 'react';
import type { Product } from '../../../types/searchTypes';

export const useMySales = () => {
  const initialProducts = useLoaderData() as Product[];
  const [products] = useState<Product[]>(initialProducts);
  const navigate = useNavigate();

  const handleStartSelling = () => {
    navigate('/my-products/new');
  };

  return {
    products,
    handleStartSelling,
  };
};
