import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { UserSidebar } from '../../components/UserSidebar/UserSidebar';
import { useIsMobile } from '../../hooks/use-is-mobile';

export const Dashboard = () => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!isMobile) {
      navigate('/my-products', { replace: true });
    }
  }, [isMobile, navigate]);

  if (!isMobile) {
    return null;
  }

  return (
    <div className="flex h-[calc(100vh-179px)] w-full items-center justify-center">
      <UserSidebar />
    </div>
  );
};
