import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ListChecks, Calendar, BarChart2, Users } from 'lucide-react';
import useStore from '../store';

const Home = () => {
  const { projects, tasks, sprints } = useStore();

  const stats = [
    { label: 'Projeler', value: projects.length, icon: ListChecks, color: 'bg-blue-500' },
    { label: 'Görevler', value: tasks.length, icon: ListChecks, color: 'bg-green-500' },
    { label: 'Sprintler', value: sprints.length, icon: Calendar, color: 'bg-purple-500' },
    { label: 'Takım Üyeleri', value: 5, icon: Users, color: 'bg-yellow-500' }
  ];

  return (
    <div className="container mx-auto px-4">
      <motion.h1
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-2xl font-bold text-gray-800 mb-6"
      >
        Dashboard
      </motion.h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
          >
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color} text-white mb-4`}>
              <stat.icon size={24} />
            </div>
            <p className="text-gray-500 mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Son Görevler</h2>
            <Link to="/tasks" className="text-blue-600 text-sm font-medium">Tümünü Gör</Link>
          </div>
          <div className="space-y-4">
            {tasks.slice(0, 3).map((task) => (
              <div key={task.id} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">{task.title}</p>
                  <p className="text-sm text-gray-500">{task.project}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${task.status === 'Tamamlandı' ? 'bg-green-100 text-green-800' : task.status === 'Devam Ediyor' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {task.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Aktif Sprintler</h2>
            <Link to="/sprints" className="text-blue-600 text-sm font-medium">Tümünü Gör</Link>
          </div>
          <div className="space-y-4">
            {sprints.slice(0, 2).map((sprint) => (
              <div key={sprint.id} className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-gray-800">{sprint.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${sprint.status === 'Aktif' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                    {sprint.status}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>{sprint.startDate} - {sprint.endDate}</span>
                  <span>{sprint.tasks.length} görev</span>
                </div>
                <div className="mt-3">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${sprint.progress}%` }}
                    ></div>
                  </div>
                  <p className="text-right text-sm text-gray-500 mt-1">%{sprint.progress} tamamlandı</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;