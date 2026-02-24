import React from 'react';
import { type Column as ColumnType } from '../types/kanban.types';
import { useKanban } from '../context/KanbanContext';
import Card from './Card';
import AddCardForm from './AddCardForm';
import { FiMoreVertical } from 'react-icons/fi';

interface ColumnProps {
  column: ColumnType;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, columnId: string) => void;
  onCardDragStart: (e: React.DragEvent, cardId: string, sourceColumn: string, index: number) => void;
  onCardDragEnd?: (e: React.DragEvent) => void;
  onCardDrop: (e: React.DragEvent, destinationColumn: string, index: number) => void;
  color: string;
}

const Column: React.FC<ColumnProps> = ({
  column,
  onDragOver,
  onDrop,
  onCardDragStart,
  onCardDragEnd,
  onCardDrop,
  color,
}) => {
  const { addCard } = useKanban();

  return (
    <div
      className="flex-1 min-w-70 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/50 border border-white/50 p-5 transition-all duration-300 hover:shadow-2xl hover:shadow-gray-300/50"
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, column.id)}
    >
      {/* Column Header with Gradient */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className={`w-1.5 h-8 rounded-full bg-linear-to-b ${color}`} />
          <div>
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              {column.title}
              <span className={`px-2 py-0.5 text-xs font-medium text-white rounded-full bg-linear-to-r ${color}`}>
                {column.cards.length}
              </span>
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              {column.cards.length === 0 ? 'No tasks' : `${column.cards.length} task${column.cards.length > 1 ? 's' : ''}`}
            </p>
          </div>
        </div>
        <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
          <FiMoreVertical className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      {/* Cards Container with custom scrollbar */}
      <div className="space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto pr-1 custom-scrollbar">
        {column.cards.length === 0 ? (
          <div className="text-center py-8 px-4 border-2 border-dashed border-gray-200 rounded-xl">
            <p className="text-sm text-gray-400">No cards yet</p>
            <p className="text-xs text-gray-300 mt-1">Click below to add one</p>
          </div>
        ) : (
          column.cards.map((card, index) => (
            <Card
              key={card.id}
              card={card}
              index={index}
              columnId={column.id}
              onDragStart={onCardDragStart}
              onDragEnd={onCardDragEnd}
              onDragOver={onDragOver}
              onDrop={onCardDrop}
            />
          ))
        )}
      </div>

      {/* Add Card Form with styling */}
      <div className="mt-4 pt-3 border-t border-gray-100">
        <AddCardForm onAdd={(title) => addCard(column.id, title)} />
      </div>
    </div>
  );
};

export default Column;