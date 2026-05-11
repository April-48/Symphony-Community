import { Outlet } from 'react-router-dom';
import { TopNavbar } from './TopNavbar';
import { LeftSidebar } from './LeftSidebar';
import { RightSidebar } from './RightSidebar';

export function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopNavbar />
      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-6 px-4 py-6">
        <LeftSidebar />
        <main className="min-w-0 flex-1 space-y-4">
          <Outlet />
        </main>
        <RightSidebar />
      </div>
    </div>
  );
}
