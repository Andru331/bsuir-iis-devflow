import { configureStore, createSlice } from '@reduxjs/toolkit';

const contact = createSlice({
  name: 'contact',
  initialState: { status: 'idle', message: '', receipt: null },
  reducers: {
    reset: () => ({ status: 'idle', message: '', receipt: null }),
    begin: () => ({ status: 'loading', message: 'Отправляем сообщение…', receipt: null }),
    succeed: (_, { payload }) => ({ status: 'success', message: 'Сообщение отправлено.', receipt: payload }),
    fail: (_, { payload }) => ({ status: 'error', message: payload, receipt: null }),
  },
});

export const { reset, begin, succeed, fail } = contact.actions;
export const createStore = () => configureStore({ reducer: { contact: contact.reducer } });
