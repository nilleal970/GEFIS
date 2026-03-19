'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name }),
    });

    if (res.ok) {
      if (isLogin) {
        const { access_token } = await res.json();
        localStorage.setItem('token', access_token);
        router.push('/dashboard');
      } else {
        setIsLogin(true);
        alert('Conta criada com sucesso! Faça login.');
      }
    } else {
      alert('Erro na autenticação.');
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50">
      <form onSubmit={handleSubmit} className="w-full max-w-sm p-8 bg-white rounded-2xl shadow-md">
        <h1 className="text-2xl font-bold mb-6">{isLogin ? 'Login' : 'Criar Conta'}</h1>
        {!isLogin && (
          <input type="text" placeholder="Nome" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-3 mb-4 border rounded-lg" required />
        )}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 mb-4 border rounded-lg" required />
        <input type="password" placeholder="Senha" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 mb-6 border rounded-lg" required />
        <button type="submit" className="w-full p-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800">
          {isLogin ? 'Entrar' : 'Registrar'}
        </button>
        <p className="mt-4 text-sm text-center cursor-pointer text-gray-600" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Não tem conta? Registre-se' : 'Já tem conta? Faça login'}
        </p>
      </form>
    </main>
  );
}
