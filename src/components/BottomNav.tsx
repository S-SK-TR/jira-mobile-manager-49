import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ListChecks, Calendar, BarChart2, User } from 'lucide-react';

const BottomNav = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: LayoutDashboard },
    { path: '/projects', icon: ListChecks },
    { path: '/tasks', icon: ListChecks },
    { path: '/sprints', icon: Calendar },
    { path: '/reports', icon: BarChart2 },
    { path: '/profile', icon: User }
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200">
      <div className="flex justify-around py-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center p-2 rounded-lg ${location.pathname === item.path ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
          >
            <item.icon size={24} />
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;