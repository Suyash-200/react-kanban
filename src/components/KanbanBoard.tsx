import React, { useState } from 'react';
import { useKanban } from '../context/KanbanContext';
import Column from './Column';
import { type ColumnType } from '../types/kanban.types';
import { FiGrid } from 'react-icons/fi';

const KanbanBoard: React.FC = () => {
  const { columns, moveCard, reorderCards } = useKanban();
  const [draggedItem, setDraggedItem] = useState<{
    id: string;
    sourceColumn: string;
    index: number;
  } | null>(null);

  const handleDragStart = (e: React.DragEvent, cardId: string, sourceColumn: string, index: number) => {
    setDraggedItem({ id: cardId, sourceColumn, index });
    e.dataTransfer.setData('text/plain', cardId);
    e.dataTransfer.effectAllowed = 'move';
    // Add a class to the dragged element for styling
    const el = e.target as HTMLElement;
    el.classList.add('opacity-50', 'scale-95', 'rotate-1');
  };

  const handleDragEnd = (e: React.DragEvent) => {
    const el = e.target as HTMLElement;
    el.classList.remove('opacity-50', 'scale-95', 'rotate-1');
    setDraggedItem(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleColumnDrop = (e: React.DragEvent, destinationColumn: string) => {
    e.preventDefault();
    
    if (!draggedItem) return;

    const { id, sourceColumn } = draggedItem;
    
    if (sourceColumn !== destinationColumn) {
      moveCard(id, sourceColumn as ColumnType, destinationColumn as ColumnType);
    }
    
    setDraggedItem(null);
  };

  const handleCardDrop = (e: React.DragEvent, destinationColumn: string, destinationIndex: number) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedItem) return;

    const { id, sourceColumn, index: sourceIndex } = draggedItem;

    if (sourceColumn === destinationColumn) {
      if (sourceIndex !== destinationIndex) {
        reorderCards(sourceColumn as ColumnType, sourceIndex, destinationIndex);
      }
    } else {
      moveCard(id, sourceColumn as ColumnType, destinationColumn as ColumnType, destinationIndex);
    }

    setDraggedItem(null);
  };

  const columnColors = {
    todo: 'from-blue-500 to-cyan-500',
    inProgress: 'from-amber-500 to-orange-500',
    done: 'from-emerald-500 to-teal-500'
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header with modern design */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-linear-to-br from-blue-600 to-purple-600 rounded-xl shadow-lg shadow-blue-500/20">
              <FiGrid className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Kanban Flow
              </h1>
              <p className="text-sm text-gray-500 mt-1">Organize your tasks efficiently</p>
            </div>
          </div>
          
          {/* Stats */}
          <div className="hidden md:flex items-center gap-4">
            {columns.map((col) => (
              <div key={col.id} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full bg-linear-to-r ${columnColors[col.id as keyof typeof columnColors]}`} />
                <span className="text-sm font-medium text-gray-600">
                  {col.title}: <span className="text-gray-900">{col.cards.length}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Columns container */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-6">
          {columns.map((column) => (
            <Column
              key={column.id}
              column={column}
              onDragOver={handleDragOver}
              onDrop={handleColumnDrop}
              onCardDragStart={handleDragStart}
              onCardDragEnd={handleDragEnd}
              onCardDrop={handleCardDrop}
              color={columnColors[column.id as keyof typeof columnColors]}
            />
          ))}
        </div>

        {/* Footer hint */}
        <div className="mt-8 text-center text-sm text-gray-400">
          <p>✨ Drag and drop cards to move them between columns • Click on a card to edit</p>
        </div>
      </div>
    </div>
  );
};

export default KanbanBoard;