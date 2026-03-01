import { useMemo, useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import type { AuthUser } from '../../../types/userTypes';

interface UserSidebarProps {
  isExpanded: boolean;
  toggleSidebar: () => void;
  currentAvatarUrl: string | null;
  links: { name: string; path: string; icon: string; disabled?: boolean }[];
  logout: () => void;
  user: AuthUser | null;
}

export const useUserSidebar = (): UserSidebarProps => {
  const { user, logout } = useAuth();
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  const toggleSidebar = () => setIsExpanded(prev => !prev);
  const apiBaseUrl = useMemo(
    () => (import.meta.env.VITE_API_URL ?? '/api').replace(/\/$/, ''),
    []
  );

  const currentAvatarUrl = user?.avatarUrl
    ? `${apiBaseUrl}/media/${user.avatarUrl}`
    : null;

  const links = [
    { name: 'Mis productos', path: '/my-products', icon: '📦' },
    { name: 'Favoritos', path: '/favorites', icon: '❤️' },
    { name: 'Compras', path: '/my-purchases', icon: '🛍️', disabled: true },
    { name: 'Ventas', path: '/my-sales', icon: '💰', disabled: true },
    { name: 'Valoraciones', path: '/reviews', icon: '⭐️', disabled: true },
    { name: 'Perfil', path: '/profile', icon: '👤' },
  ];

  return {
    isExpanded,
    toggleSidebar,
    currentAvatarUrl,
    links,
    logout,
    user,
  };
};
