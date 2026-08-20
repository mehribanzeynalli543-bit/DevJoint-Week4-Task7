import React, { useContext, useState } from 'react';
import { GlobalContext } from '../../../context/GlobalContext';
import { useNavigate } from 'react-router-dom';

export default function TodoApp() {
  const { todos, loading, error, addTodo, deleteTodo } = useContext(GlobalContext);
  const [text, setText] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText('');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="p-8 max-w-md w-full bg-white rounded-lg shadow border">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Dashboard & Todo</h2>
          <button 
            onClick={handleLogout}
            className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200 cursor-pointer font-semibold"
          >
            Çıxış
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
          <input 
            type="text" 
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="border p-2 rounded w-full"
            placeholder="Yeni tapşırıq yazın..."
          />
          <button 
            type="submit" 
            className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-600 font-semibold"
          >
            Əlavə et
          </button>
        </form>

        {error && <p className="text-red-500 text-xs mb-4 text-center">{error}</p>}

        <ul className="flex flex-col gap-2">
          {todos.map((todo) => (
            <li key={todo.id} className="flex justify-between items-center border p-3 rounded bg-gray-50">
              <span className={todo.completed ? 'line-through text-gray-400' : ''}>
                {todo.title}
              </span>
              <button 
                onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700 text-sm font-semibold cursor-pointer"
              >
                Sil
              </button>
            </li>
          ))}
        </ul>
        {loading && <p className="text-xs text-gray-400 mt-4 text-center">Server ilə əlaqə saxlanılır...</p>}
      </div>
    </div>
  );
}