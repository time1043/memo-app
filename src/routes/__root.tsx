import { createRootRoute, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { Toaster } from 'sonner';

import ButtomNav from '@/components/ButtomNav';
import NotFound from '@/components/error/NotFound';
import Navbar from '@/components/Navbar';

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
});

function RootLayout() {
  return (
    <>
      <Navbar />

      {/* https://sonner.emilkowal.ski/ */}
      {/* https://react-hot-toast.com/ */}
      <main>
        <Outlet />
        <TanStackRouterDevtools position="top-right" />
        <Toaster position="top-center" richColors />
      </main>

      <ButtomNav />
    </>
  );
}
