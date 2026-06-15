import React, { createContext, useContext, useState } from 'react';

export interface Task {
  id: number;
  title: string;
  description?: string;
  createdAt: string;
  status: 0 | 1 | 2;
}

interface TaskContextType {
  tasks: Task[];
  addTask: (title: string, description: string) => void;
  updateTaskStatus: (id: number, newStatus: 0 | 1 | 2) => void;
  deleteTask: (id: number) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Сразу добавляем 3 задачи для красоты
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Изучить основы Ant Design', description: 'Посмотреть компоненты', createdAt: '15.06.2026', status: 0 },
    { id: 2, title: 'Сделать вторую домашку по веб-разработке', description: 'Создать Канбан-доску', createdAt: '15.06.2026', status: 1 },
    { id: 3, title: 'Настроить TypeScript в проекте', description: 'Описать интерфейсы', createdAt: '15.06.2026', status: 2 }
  ]);

  const addTask = (title: string, description: string) => {
    const newTask: Task = {
      id: tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
      title,
      description,
      createdAt: new Date().toLocaleDateString(),
      status: 0,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const updateTaskStatus = (id: number, newStatus: 0 | 1 | 2) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
    );
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTaskStatus, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTasks must be used within TaskProvider');
  return context;
};
