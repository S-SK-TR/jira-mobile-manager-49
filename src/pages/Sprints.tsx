import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import useStore from '../store';

const Sprints = () => {
  const { sprints, addSprint } = useStore();

  const handleAddSprint = () => {
    const newSprint = {
      id: Date.now().toString(),
      name: `Sprint ${sprints.length + 1}`,
      status: 'Planlanıyor',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      tasks: [],
      progress: 0
    };
    addSprint(newSprint);
  };

  return (
    <div className="container mx-auto px-4">
      <div className="flex justify-between items-center mb-6">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold text-gray-800"
        >
          Sprintler
        </motion.h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddSprint}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          <span>Yeni Sprint</span>
        </motion.button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sprints.map((sprint, index) => (
          <motion.div
            key={sprint.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-800">{sprint.name}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${sprint.status === 'Aktif' ? 'bg-blue-100 text-blue-800' : sprint.status === 'Tamamlandı' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {sprint.status}
              </span>
            </div>
            <div className="flex justify-between text-sm text-gray-500 mb-4">
              <span>{sprint.startDate} - {sprint.endDate}</span>
              <span>{sprint.tasks.length} görev</span>
            </div>
            <div className="mb-4">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${sprint.progress}%` }}
                ></div>
              </div>
              <p className="text-right text-sm text-gray-500 mt-1">%{sprint.progress} tamamlandı</p>
            </div>
            <div className="flex justify-end">
              <button className="text-blue-600 text-sm font-medium hover:underline">Detaylar</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Sprints;