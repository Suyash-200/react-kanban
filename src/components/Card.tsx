import React, { useState, useRef, useEffect } from 'react';
import { FiEdit2, FiTrash2, FiCheck, FiX, FiMove } from 'react-icons/fi';
import { useKanban } from '../context/KanbanContext';
import { type Card as CardType } from '../types/kanban.types';

interface CardProps {
  card: CardType;
  index: number;
  columnId: string;
  onDragStart: (e: React.DragEvent, cardId: string, sourceColumn: string, index: number) => void;
  onDragEnd?: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, destinationColumn: string, index: number) => void;
}

const Card: React.FC<CardProps> = ({
  card,
  index,
  columnId,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
}) => {
  const { deleteCard, updateCardTitle } = useKanban();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(card.title);
  const [isHovered, setIsHovered] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleEdit = () => {
    setIsEditing(true);
    setEditTitle(card.title);
  };

  const handleSave = () => {
    if (editTitle.trim() && editTitle !== card.title) {
      updateCardTitle(card.id, editTitle);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditTitle(card.title);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  // Get random pastel color based on card id for visual variety
  const getCardColor = (id: string) => {
    const colors = [
      'from-white to-blue-50 border-blue-100',
      'from-white to-purple-50 border-purple-100',
      'from-white to-pink-50 border-pink-100',
      'from-white to-green-50 border-green-100',
      'from-white to-amber-50 border-amber-100',
    ];
    const index = parseInt(id, 36) % colors.length;
    return colors[index];
  };

  if (isEditing) {
    return (
      <div className="p-4 bg-linear-to-br from-white to-gray-50 rounded-xl shadow-lg border border-gray-200 animate-slideDown">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 px-3 py-2 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Enter card title..."
          />
          <button
            onClick={handleSave}
            className="p-2 text-green-600 hover:text-white hover:bg-green-600 rounded-lg transition-all group"
            title="Save"
          >
            <FiCheck className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </button>
          <button
            onClick={handleCancel}
            className="p-2 text-red-600 hover:text-white hover:bg-red-600 rounded-lg transition-all group"
            title="Cancel"
          >
            <FiX className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, card.id, columnId, index)}
      onDragEnd={onDragEnd}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, columnId, index)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative p-4 bg-linear-to-br ${getCardColor(card.id)} rounded-xl shadow-md hover:shadow-xl border-2 transition-all duration-300 cursor-move hover:-translate-y-0.5 hover:border-blue-200 ${isHovered ? 'shadow-blue-200/50' : ''}`}
    >
      {/* Drag indicator */}
      <div className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
        <FiMove className="w-4 h-4 text-gray-400" />
      </div>

      <div className="flex items-start justify-between gap-3 pl-6">
        <p className="flex-1 text-sm text-gray-700 wrap-break-word font-medium leading-relaxed">
          {card.title}
        </p>
        
        {/* Action buttons with animations */}
        <div className={`flex gap-1 transition-all duration-300 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'}`}>
          <button
            onClick={handleEdit}
            className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all group/edit"
            title="Edit card"
          >
            <FiEdit2 className="w-3.5 h-3.5 group-hover/edit:scale-110 transition-transform" />
          </button>
          <button
            onClick={() => deleteCard(card.id)}
            className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all group/delete"
            title="Delete card"
          >
            <FiTrash2 className="w-3.5 h-3.5 group-hover/delete:scale-110 transition-transform" />
          </button>
        </div>
      </div>

      {/* Footer with subtle timestamp or metadata */}
      <div className="mt-3 flex items-center gap-2 text-[10px] text-gray-400">
        <span className="px-2 py-0.5 bg-white/50 rounded-full">
          #{card.id.slice(-4)}
        </span>
        <span>•</span>
        <span>Drag to move</span>
      </div>
    </div>
  );
};

export default Card;