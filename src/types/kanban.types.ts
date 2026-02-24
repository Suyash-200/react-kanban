export type ColumnType = 'todo' | 'inProgress' | 'done';

export interface Card {
  id: string;
  title: string;
  column: ColumnType;
  order: number;
}

export interface Column {
  id: ColumnType;
  title: string;
  cards: Card[];
}