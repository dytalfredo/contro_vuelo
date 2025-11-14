import React, { useState } from 'react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication
    if (username && password) {
      setError('');
      onLogin();
    } else {
      setError('Por favor, ingrese usuario y contraseña.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-radar-bg p-4">
      <div className="w-full max-w-md bg-panel-bg border border-radar-blue/50 rounded-lg shadow-lg shadow-radar-blue/10 p-8 backdrop-blur-sm animate-fadeIn">
        <h1 className="text-3xl font-orbitron text-center text-radar-blue mb-2">ACCESO ATC</h1>
        <p className="text-center text-gray-400 mb-8">Simulador de Control de Tráfico Aéreo v1.0</p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-radar-green font-bold mb-2" htmlFor="username">
              Indicativo / Usuario
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-black/30 border border-radar-blue/50 focus:border-radar-green rounded py-2 px-3 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-radar-green/50 transition-all"
              placeholder="ej., admin"
            />
          </div>
          <div className="mb-6">
            <label className="block text-radar-green font-bold mb-2" htmlFor="password">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/30 border border-radar-blue/50 focus:border-radar-green rounded py-2 px-3 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-radar-green/50 transition-all"
              placeholder="ej., contraseña"
            />
          </div>
          {error && <p className="text-radar-amber text-center mb-4">{error}</p>}
          <div className="flex items-center justify-center">
            <button
              type="submit"
              className="bg-radar-blue hover:bg-radar-green text-radar-bg font-bold py-2 px-6 rounded-md focus:outline-none focus:shadow-outline transition-all duration-300 font-orbitron tracking-wider transform hover:scale-105"
            >
              CONECTAR
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;