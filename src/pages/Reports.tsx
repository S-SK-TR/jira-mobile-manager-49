import { motion } from 'framer-motion';
import { BarChart2, PieChart, Calendar, Users } from 'lucide-react';
import useStore from '../store';

const Reports = () => {
  const { tasks, sprints } = useStore();

  const completedTasks = tasks.filter(task => task.status === 'Tamamlandı').length;
  const inProgressTasks = tasks.filter(task => task.status === 'Devam Ediyor').length;
  const todoTasks = tasks.filter(task => task.status === 'Yapılacak').length;

  const activeSprints = sprints.filter(sprint => sprint.status === 'Aktif').length;
  const completedSprints = sprints.filter(sprint => sprint.status === 'Tamamlandı').length;

  const taskStatusData = {
    labels: ['Tamamlandı', 'Devam Ediyor', 'Yapılacak'],
    datasets: [{
      data: [completedTasks, inProgressTasks, todoTasks],
      backgroundColor: ['#3b82f6', '#60a5fa', '#93c5fd']
    }]
  };

  const sprintStatusData = {
    labels: ['Aktif', 'Tamamlandı'],
    datasets: [{
      data: [activeSprints, completedSprints],
      backgroundColor: ['#3b82f6', '#10b981']
    }]
  };

  return (
    <div className="container mx-auto px-4">
      <motion.h1
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-2xl font-bold text-gray-800 mb-6"
      >
        Raporlar
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
              <BarChart2 size={20} />
            </div>
            <h2 className="text-lg font-semibold text-gray-800">Görev Durumları</h2>
          </div>
          <div className="h-64">
            {/* Buraya gerçek bir grafik kütüphanesi entegre edilebilir */}
            <div className="flex justify-center items-center h-full text-gray-500">
              Görev Durumları Grafiği
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-green-600">
              <PieChart size={20} />
            </div>
            <h2 className="text-lg font-semibold text-gray-800">Sprint Durumları</h2>
          </div>
          <div className="h-64">
            {/* Buraya gerçek bir grafik kütüphanesi entegre edilebilir */}
            <div className="flex justify-center items-center h-full text-gray-500">
              Sprint Durumları Grafiği
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
              <Calendar size={20} />
            </div>
            <h3 className="text-sm font-medium text-gray-500">Toplam Görev</h3>
          </div>
          <p className="text-3xl font-bold text-gray-800">{tasks.length}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center text-green-600">
              <Calendar size={20} />
            </div>
            <h3 className="text-sm font-medium text-gray-500">Tamamlanan Görev</h3>
          </div>
          <p className="text-3xl font-bold text-gray-800">{completedTasks}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center text-yellow-600">
              <Calendar size={20} />
            </div>
            <h3 className="text-sm font-medium text-gray-500">Devam Eden Görev</h3>
          </div>
          <p className="text-3xl font-bold text-gray-800">{inProgressTasks}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center text-red-600">
              <Calendar size={20} />
            </div>
            <h3 className="text-sm font-medium text-gray-500">Yapılacak Görev</h3>
          </div>
          <p className="text-3xl font-bold text-gray-800">{todoTasks}</p>
        </div>
      </div>
    </div>
  );
};

export default Reports;