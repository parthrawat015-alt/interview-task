import { NavLink, Outlet } from 'react-router-dom';
import { Home, FileText } from 'lucide-react';

export function Layout() {
  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-20 bg-gradient-to-b from-blue-600 to-blue-700 text-white flex flex-col items-center py-8 shadow-lg">
        <nav className="flex flex-col gap-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex flex-col items-center gap-2 px-4 py-3 rounded-lg transition-colors ${
                isActive ? 'bg-white/20' : 'hover:bg-white/10'
              }`
            }
          >
            <Home className="w-6 h-6" />
            <span className="text-xs font-medium">Dashboard</span>
          </NavLink>
          <NavLink
            to="/detail-list"
            className={({ isActive }) =>
              `flex flex-col items-center gap-2 px-4 py-3 rounded-lg transition-colors ${
                isActive ? 'bg-white/20' : 'hover:bg-white/10'
              }`
            }
          >
            <FileText className="w-6 h-6" />
            <span className="text-xs font-medium">Detail List</span>
          </NavLink>
        </nav>
      </aside>
      <main className="flex-1 overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}
