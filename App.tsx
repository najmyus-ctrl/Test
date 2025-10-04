
 React, { useState, useEffect, useCallback } from 'react';
import type { Task, TaskStatus } from './types';
import Header from './components/Header';
import AddTaskForm from './components/AddTaskForm';
import TaskItem from './components/TaskItem';
import StatsPanel from './components/StatsPanel';
import { TrophyIcon, SadFaceIcon } from './components/icons';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const savedTasks = localStorage.getItem('tasks');
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error("Could not parse tasks from localStorage", error);
      return [];
    }
  });

  const [rewards, setRewards] = useState<number>(() => {
    try {
      const savedRewards = localStorage.getItem('rewards');
      return savedRewards ? parseInt(savedRewards, 10) : 0;
    } catch (error) {
      console.error("Could not parse rewards from localStorage", error);
      return 0;
    }
  });

  const [punishments, setPunishments] = useState<number>(() => {
    try {
      const savedPunishments = localStorage.getItem('punishments');
      return savedPunishments ? parseInt(savedPunishments, 10) : 0;
    } catch (error) {
      console.error("Could not parse punishments from localStorage", error);
      return 0;
    }
  });
  
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('rewards', rewards.toString());
  }, [rewards]);

  useEffect(() => {
    localStorage.setItem('punishments', punishments.toString());
  }, [punishments]);

  const handleAddTask = useCallback((taskText: string) => {
    const newTask: Task = {
      id: Date.now(),
      text: taskText,
      status: 'pending',
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
  }, []);

  const handleUpdateTaskStatus = useCallback((taskId: number, newStatus: TaskStatus) => {
    setTasks(prevTasks =>
      prevTasks.map(task => {
        if (task.id === taskId && task.status === 'pending') {
          if (newStatus === 'completed') {
            setRewards(prev => prev + 1);
          } else if (newStatus === 'failed') {
            setPunishments(prev => prev + 1);
          }
          return { ...task, status: newStatus };
        }
        return task;
      })
    );
  }, []);
  
  const resetDay = () => {
      setTasks(prevTasks => prevTasks.map(task => ({...task, status: 'pending'})));
  }

  return (
    <div className="min-h-screen text-gray-800 p-4 sm:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto bg-blue-200 p-6 rounded-3xl border-8 border-black shadow-2xl">
        <Header />
        
        <div className="flex flex-col sm:flex-row gap-4 my-6">
          <StatsPanel 
            icon={<TrophyIcon />} 
            count={rewards} 
            label="الجوائز" 
            colorClasses="bg-yellow-300" 
          />
          <StatsPanel 
            icon={<SadFaceIcon />} 
            count={punishments} 
            label="العقوبات" 
            colorClasses="bg-rose-400" 
          />
        </div>
        
        <AddTaskForm onAddTask={handleAddTask} />
        
        <div className="space-y-4">
            {tasks.length > 0 ? (
                 tasks.map(task => (
                    <TaskItem key={task.id} task={task} onUpdateStatus={handleUpdateTaskStatus} />
                ))
            ) : (
                <div className="text-center p-8 bg-white/50 rounded-2xl border-4 border-dashed border-gray-500">
                    <p className="text-xl text-gray-700 font-semibold">لم تتم إضافة أي مهام بعد. هيا بنا نبدأ!</p>
                </div>
            )}
        </div>
        
        {tasks.some(t => t.status !== 'pending') && (
            <div className="mt-8 text-center">
                <button onClick={resetDay} className="px-8 py-3 bg-sky-500 text-white font-bold text-lg rounded-xl border-4 border-black shadow-md hover:bg-sky-600 transform hover:-translate-y-1 transition-all">
                    بدء يوم جديد
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default App;
