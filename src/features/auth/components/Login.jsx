import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    // Token yaradırıq və localStorage-ə yazırıq
    localStorage.setItem('token', 'fake-jwt-token-12345');

    // Token Expiration: 10 saniyə sonra token avtomatik silinəcək və loginə atacaq
    setTimeout(() => {
      localStorage.removeItem('token');
      alert('Tokenin vaxtı bitdi! Zəhmət olmasa yenidən daxil olun.');
      navigate('/login');
    }, 10000); // Test üçün 10 saniyə qoyduk

    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <form onSubmit={handleLogin} className="p-8 max-w-sm w-full bg-white rounded-lg shadow border flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Daxil Ol</h2>
        <input 
          type="text" 
          placeholder="İstifadəçi adı..." 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-2 rounded w-full"
        />
        <button type="submit" className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 font-semibold cursor-pointer">
          Giriş Et
        </button>
      </form>
    </div>
  );
}