
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { dummybooks } from './dummy';
import { Book } from '../types';

type State = {
  books: Book[] | null;
};

const initialState: State = {
  books: dummybooks,
};

const bookSlice = createSlice({
  name: 'book',
  initialState,
  reducers: {
    setBooks(state, action: PayloadAction<{ books: Book[] }>) {
      state.books = action.payload.books;
    },
  },
  selectors: {
    allBooks: state => state.books,
  },
});

export const { setBooks } = bookSlice.actions;
export const { allBooks } = bookSlice.selectors;

export default bookSlice;
