import { Outlet } from 'react-router';
import { UserSidebar } from '../components/UserSidebar/UserSidebar';
import { useIsMobile } from '../hooks/use-is-mobile';
import { BackButton } from '../components/BackButton/BackButton';

export const UserLayout = () => {
  const isMobile = useIsMobile();
  return (
    <>
      <main className="bg-white flex h-[calc(100vh-179px)] w-full flex-col md:flex-row md:h-[calc(100vh-81px)]">
        {isMobile ? <BackButton link="/dashboard" /> : <UserSidebar />}
        <section className="flex-1 p-6 md:p-10">
          <Outlet />
        </section>
      </main>
    </>
  );
};
