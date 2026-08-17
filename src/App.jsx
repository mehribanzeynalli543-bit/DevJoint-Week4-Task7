import React from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import TodoApp from './features/todos/components/TodoApp';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="p-8 max-w-md w-full bg-white rounded-lg shadow border">
        <h2 className="text-2xl font-bold mb-6">Feature-Based Struktur</h2>
        
        <ErrorBoundary>
          <TodoApp />
        </ErrorBoundary>
      </div>
    </div>
  );
}