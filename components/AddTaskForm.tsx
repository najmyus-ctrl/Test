
import React, { useState } from 'react';
import { PlusIcon } from './icons';

interface AddTaskFormProps {
  onAddTask: (taskText: string) => void;
}

const AddTaskForm: React.FC<AddTaskFormProps> = ({ onAddTask }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAddTask(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 items-center mt-6 mb-8">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="أضف مهمة جديدة..."
        className="flex-grow p-4 text-lg bg-white border-4 border-black rounded-xl focus:outline-none focus:ring-4 focus:ring-yellow-400 transition-shadow"
      />
      <button
        type="submit"
        className="bg-lime-400 text-black p-4 rounded-xl border-4 border-black shadow-md hover:bg-lime-500 transform hover:-translate-y-1 transition-all"
        aria-label="أضف مهمة"
      >
        <PlusIcon className="w-8 h-8" />
      </button>
    </form>
  );
};

export default AddTaskForm;
