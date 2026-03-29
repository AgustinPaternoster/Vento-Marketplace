import { Outlet } from 'react-router';
import { UserSidebar } from '../components/UserSidebar/UserSidebar';
import { useIsMobile } from '../hooks/useIsMobile';
import { BackButton } from '../components/BackButton/BackButton';

export const UserLayout = () => {
  const isMobile = useIsMobile();
  return (
    <>
      <main className="bg-white flex min-h-[calc(100vh-179px)] w-full flex-col md:flex-row md:min-h-[calc(100vh-81px)]">
        {isMobile ? <BackButton link="/dashboard" /> : <UserSidebar />}
        <section className="flex-1 p-6 pb-20 md:p-10 md:pb-16">
          <Outlet />
        </section>
      </main>
    </>
  );
};
