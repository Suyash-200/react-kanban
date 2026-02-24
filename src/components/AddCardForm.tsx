import React, { useState } from 'react';
import { FiPlus, FiX, FiCheck } from 'react-icons/fi';

interface AddCardFormProps {
  onAdd: (title: string) => void;
}

const AddCardForm: React.FC<AddCardFormProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title);
      setTitle('');
      setIsAdding(false);
    }
  };

  if (!isAdding) {
    return (
      <button
        onClick={() => setIsAdding(true)}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 rounded-xl border-2 border-dashed border-gray-200 hover:border-blue-300 transition-all group"
      >
        <FiPlus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
        <span>Add New Card</span>
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="animate-slideUp">
      <div className="relative">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter card title..."
          className="w-full px-4 py-3 text-sm bg-white border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all pr-24"
          autoFocus
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
          <button
            type="submit"
            className="p-1.5 text-green-600 hover:text-white hover:bg-green-600 rounded-lg transition-all group"
            title="Add card"
          >
            <FiCheck className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </button>
          <button
            type="button"
            onClick={() => setIsAdding(false)}
            className="p-1.5 text-red-600 hover:text-white hover:bg-red-600 rounded-lg transition-all group"
            title="Cancel"
          >
            <FiX className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    </form>
  );
};

export default AddCardForm;