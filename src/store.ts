import { create } from 'zustand';

interface Project {
  id: string;
  name: string;
  description: string;
  status: string;
  startDate: string;
  endDate: string;
  team: string[];
  tasks: string[];
}

interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  project: string;
  assignee: string;
  dueDate: string;
}

interface Sprint {
  id: string;
  name: string;
  status: string;
  startDate: string;
  endDate: string;
  tasks: string[];
  progress: number;
}

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  joinDate: string;
}

interface AppState {
  projects: Project[];
  tasks: Task[];
  sprints: Sprint[];
  user: User;
  addProject: (project: Project) => void;
  addTask: (task: Task) => void;
  addSprint: (sprint: Sprint) => void;
  updateUser: (user: User) => void;
}

const useStore = create<AppState>((set) => ({
  projects: [
    {
      id: '1',
      name: 'Proje Alpha',
      description: 'Alpha proje açıklaması',
      status: 'Devam Ediyor',
      startDate: '2023-11-01',
      endDate: '2023-12-15',
      team: ['Ahmet', 'Ayşe', 'Mehmet'],
      tasks: ['1', '2', '3']
    },
    {
      id: '2',
      name: 'Proje Beta',
      description: 'Beta proje açıklaması',
      status: 'Planlanıyor',
      startDate: '2023-12-20',
      endDate: '2024-01-31',
      team: ['Fatma', 'Ali', 'Veli'],
      tasks: ['4', '5']
    }
  ],

  tasks: [
    {
      id: '1',
      title: 'UI Tasarımı',
      description: 'Ana sayfa UI tasarımı',
      status: 'Tamamlandı',
      priority: 'Yüksek',
      project: 'Proje Alpha',
      assignee: 'Ahmet',
      dueDate: '2023-11-10'
    },
    {
      id: '2',
      title: 'Backend Geliştirme',
      description: 'API geliştirme',
      status: 'Devam Ediyor',
      priority: 'Yüksek',
      project: 'Proje Alpha',
      assignee: 'Ayşe',
      dueDate: '2023-11-20'
    },
    {
      id: '3',
      title: 'Testler',
      description: 'Birim testleri yaz',
      status: 'Yapılacak',
      priority: 'Orta',
      project: 'Proje Alpha',
      assignee: 'Mehmet',
      dueDate: '2023-11-25'
    },
    {
      id: '4',
      title: 'Dokümantasyon',
      description: 'Kullanıcı kılavuzu',
      status: 'Yapılacak',
      priority: 'Düşük',
      project: 'Proje Beta',
      assignee: 'Fatma',
      dueDate: '2023-12-30'
    },
    {
      id: '5',
      title: 'Entegrasyon',
      description: 'Ödeme sistemi entegrasyonu',
      status: 'Yapılacak',
      priority: 'Yüksek',
      project: 'Proje Beta',
      assignee: 'Ali',
      dueDate: '2024-01-15'
    }
  ],

  sprints: [
    {
      id: '1',
      name: 'Sprint 1',
      status: 'Tamamlandı',
      startDate: '2023-11-01',
      endDate: '2023-11-15',
      tasks: ['1', '2', '3'],
      progress: 100
    },
    {
      id: '2',
      name: 'Sprint 2',
      status: 'Aktif',
      startDate: '2023-11-16',
      endDate: '2023-11-30',
      tasks: ['4', '5'],
      progress: 30
    }
  ],

  user: {
    id: '1',
    name: 'Ahmet Yılmaz',
    email: 'ahmet@example.com',
    phone: '+90 555 123 4567',
    role: 'Yönetici',
    joinDate: '2023-10-01'
  },

  addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  addSprint: (sprint) => set((state) => ({ sprints: [...state.sprints, sprint] })),
  updateUser: (user) => set({ user })
}));

export default useStore;