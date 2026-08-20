import React, { createContext, useReducer, useEffect } from 'react';

export const GlobalContext = createContext();

const initialState = {
  todos: [],
  loading: false,
  error: null,
};

function todoReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_TODOS':
      return { ...state, todos: action.payload, loading: false, error: null };
    case 'ADD_TODO':
      return { ...state, todos: [action.payload, ...state.todos], loading: false };
    case 'DELETE_TODO':
      return { ...state, todos: state.todos.filter((t) => t.id !== action.payload) };
    default:
      return state;
  }
}

export function GlobalProvider({ children }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  // Məlumatları json-server-dən çəkmək
  const fetchTodos = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const res = await fetch('http://localhost:5000/todos');
      const data = await res.json();
      dispatch({ type: 'SET_TODOS', payload: data });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Məlumatları çəkmək mümkün olmadı' });
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Əlavə etmək (CRUD - Create)
  const addTodo = async (title) => {
    const newTodo = { title, completed: false };
    try {
      const res = await fetch('http://localhost:5000/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTodo),
      });
      const data = await res.json();
      dispatch({ type: 'ADD_TODO', payload: data });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Əlavə edilərkən xəta baş verdi' });
    }
  };

  // Silmək (CRUD - Delete)
  const deleteTodo = async (id) => {
    try {
      await fetch(`http://localhost:5000/todos/${id}`, {
        method: 'DELETE',
      });
      dispatch({ type: 'DELETE_TODO', payload: id });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Silinərkən xəta baş verdi' });
    }
  };

  return (
    <GlobalContext.Provider value={{ ...state, addTodo, deleteTodo }}>
      {children}
    </GlobalContext.Provider>
  );
}