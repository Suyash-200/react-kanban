/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, type ReactNode } from 'react';
import { initialColumns } from '../data/mockData';
import type { Card, Column, ColumnType } from '../types/kanban.types';

interface KanbanContextType {
  columns: Column[];
  addCard: (columnId: ColumnType, title: string) => void;
  deleteCard: (cardId: string) => void;
  updateCardTitle: (cardId: string, newTitle: string) => void;
  moveCard: (cardId: string, sourceColumn: ColumnType, destinationColumn: ColumnType, newOrder?: number) => void;
  reorderCards: (columnId: ColumnType, startIndex: number, endIndex: number) => void;
}

const KanbanContext = createContext<KanbanContextType | undefined>(undefined);

export const useKanban = () => {
  const context = useContext(KanbanContext);
  if (!context) {
    throw new Error('useKanban must be used within a KanbanProvider');
  }
  return context;
};

interface KanbanProviderProps {
  children: ReactNode;
}

export const KanbanProvider: React.FC<KanbanProviderProps> = ({ children }) => {
  const [columns, setColumns] = useState<Column[]>(initialColumns);

  const addCard = (columnId: ColumnType, title: string) => {
    if (!title.trim()) return;

    const newCard: Card = {
      id: Date.now().toString(),
      title: title.trim(),
      column: columnId,
      order: columns.find(col => col.id === columnId)!.cards.length,
    };

    setColumns(prevColumns =>
      prevColumns.map(col =>
        col.id === columnId
          ? { ...col, cards: [...col.cards, newCard] }
          : col
      )
    );
  };

  const deleteCard = (cardId: string) => {
    setColumns(prevColumns =>
      prevColumns.map(col => ({
        ...col,
        cards: col.cards.filter(card => card.id !== cardId),
      }))
    );
  };

  const updateCardTitle = (cardId: string, newTitle: string) => {
    if (!newTitle.trim()) return;

    setColumns(prevColumns =>
      prevColumns.map(col => ({
        ...col,
        cards: col.cards.map(card =>
          card.id === cardId ? { ...card, title: newTitle.trim() } : card
        ),
      }))
    );
  };

  const moveCard = (cardId: string, sourceColumn: ColumnType, destinationColumn: ColumnType, newOrder?: number) => {
    if (sourceColumn === destinationColumn && newOrder === undefined) return;

    setColumns(prevColumns => {
      const sourceCol = prevColumns.find(col => col.id === sourceColumn);
      const destCol = prevColumns.find(col => col.id === destinationColumn);
      
      if (!sourceCol || !destCol) return prevColumns;

      const cardToMove = sourceCol.cards.find(card => card.id === cardId);
      if (!cardToMove) return prevColumns;

      // Remove from source
      const newSourceCards = sourceCol.cards.filter(card => card.id !== cardId);
      
      // Update card column
      const updatedCard = { ...cardToMove, column: destinationColumn };
      
      // Add to destination
      let newDestCards: Card[];
      if (newOrder !== undefined) {
        newDestCards = [...destCol.cards];
        newDestCards.splice(newOrder, 0, updatedCard);
      } else {
        newDestCards = [...destCol.cards, updatedCard];
      }

      return prevColumns.map(col => {
        if (col.id === sourceColumn) {
          return { ...col, cards: newSourceCards };
        }
        if (col.id === destinationColumn) {
          return { ...col, cards: newDestCards };
        }
        return col;
      });
    });
  };

  const reorderCards = (columnId: ColumnType, startIndex: number, endIndex: number) => {
    if (startIndex === endIndex) return;

    setColumns(prevColumns =>
      prevColumns.map(col => {
        if (col.id !== columnId) return col;

        const newCards = [...col.cards];
        const [removed] = newCards.splice(startIndex, 1);
        newCards.splice(endIndex, 0, removed);

        return { ...col, cards: newCards };
      })
    );
  };

  return (
    <KanbanContext.Provider value={{
      columns,
      addCard,
      deleteCard,
      updateCardTitle,
      moveCard,
      reorderCards,
    }}>
      {children}
    </KanbanContext.Provider>
  );
};