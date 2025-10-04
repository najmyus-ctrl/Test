
import React from 'react';
import type { Task, TaskStatus } from '../types';
import { CheckIcon, CrossIcon } from './icons';

interface TaskItemProps {
  task: Task;
  onUpdateStatus: (taskId: number, newStatus: TaskStatus) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onUpdateStatus }) => {
  const statusClasses = {
    pending: 'bg-white',
    completed: 'bg-green-300',
    failed: 'bg-red-300',
  };

  const textDecoration = task.status !== 'pending' ? 'line-through' : 'none';

  return (
    <div className={`flex items-center justify-between p-4 rounded-2xl border-4 border-black shadow-lg mb-4 transition-colors ${statusClasses[task.status]}`}>
      <span className="text-xl font-bold text-gray-800" style={{ textDecoration }}>
        {task.text}
      </span>
      {task.status === 'pending' && (
        <div className="flex gap-3">
          <button
            onClick={() => onUpdateStatus(task.id, 'completed')}
            className="w-12 h-12 flex items-center justify-center bg-green-500 text-white rounded-full border-4 border-black transform hover:scale-110 transition-transform"
            aria-label="إكمال المهمة"
          >
            <CheckIcon className="w-6 h-6" />
          </button>
          <button
            onClick={() => onUpdateStatus(task.id, 'failed')}
            className="w-12 h-12 flex items-center justify-center bg-red-500 text-white rounded-full border-4 border-black transform hover:scale-110 transition-transform"
            aria-label="فشل المهمة"
          >
            <CrossIcon className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskItem;
