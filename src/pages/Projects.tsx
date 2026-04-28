import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import useStore from '../store';

const Projects = () => {
  const { projects, addProject } = useStore();

  const handleAddProject = () => {
    const newProject = {
      id: Date.now().toString(),
      name: `Yeni Proje ${projects.length + 1}`,
      description: 'Proje açıklaması',
      status: 'Planlanıyor',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      team: ['Ahmet', 'Ayşe', 'Mehmet'],
      tasks: []
    };
    addProject(newProject);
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
          Projeler
        </motion.h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddProject}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          <span>Yeni Proje</span>
        </motion.button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-800">{project.name}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${project.status === 'Tamamlandı' ? 'bg-green-100 text-green-800' : project.status === 'Devam Ediyor' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {project.status}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-4">{project.description}</p>
            <div className="flex justify-between text-sm text-gray-500 mb-4">
              <span>{project.startDate} - {project.endDate}</span>
              <span>{project.tasks.length} görev</span>
            </div>
            <div className="flex -space-x-2">
              {project.team.slice(0, 3).map((member, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-xs font-medium"
                >
                  {member.charAt(0)}
                </div>
              ))}
              {project.team.length > 3 && (
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-xs font-medium">
                  +{project.team.length - 3}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;