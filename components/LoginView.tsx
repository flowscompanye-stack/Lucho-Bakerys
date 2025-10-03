import React, { useState } from 'react';

interface LoginViewProps {
    onLoginSuccess: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Credenciales hardcodeadas para este ejemplo
        if (username === 'lucho' && password === 'bakery123') {
            setError('');
            onLoginSuccess();
        } else {
            setError('Usuario o contraseña incorrectos.');
        }
    };

    return (
        <div className="bg-orange-50 min-h-screen flex items-center justify-center">
            <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md m-4">
                <h1 className="text-3xl font-bold text-yellow-900 mb-2 text-center" style={{ fontFamily: "'Lora', serif" }}>Lucho's Bakery</h1>
                <h2 className="text-xl text-stone-600 mb-6 text-center">Acceso de Administrador</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-stone-700">Usuario</label>
                        <input 
                            type="text" 
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="mt-1 block w-full border border-stone-300 rounded-md shadow-sm p-3 focus:ring-yellow-700 focus:border-yellow-700"
                            required 
                            autoComplete="username"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-stone-700">Contraseña</label>
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 block w-full border border-stone-300 rounded-md shadow-sm p-3 focus:ring-yellow-700 focus:border-yellow-700"
                            required
                            autoComplete="current-password"
                        />
                    </div>
                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                    <div>
                        <button 
                            type="submit" 
                            className="w-full py-3 px-4 bg-yellow-800 text-white font-semibold rounded-lg hover:bg-yellow-900 transition-colors shadow"
                        >
                            Ingresar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginView;
