import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, ListChecks, Calendar, BarChart2, User } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/projects', icon: ListChecks, label: 'Projeler' },
    { path: '/tasks', icon: ListChecks, label: 'Görevler' },
    { path: '/sprints', icon: Calendar, label: 'Sprintler' },
    { path: '/reports', icon: BarChart2, label: 'Raporlar' },
    { path: '/profile', icon: User, label: 'Profil' }
  ];

  return (
    <nav className="hidden md:block fixed top-0 left-0 w-64 h-full bg-white shadow-lg z-50">
      <div className="h-16 flex items-center justify-center border-b border-gray-200">
        <Link to="/" className="text-xl font-bold text-blue-600">Jira Mobile</Link>
      </div>
      <div className="p-4">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${location.pathname === item.path ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'}`}
          >
            <item.icon size={18} />
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;