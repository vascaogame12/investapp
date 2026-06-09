import { useState } from 'react';
import { loginUser, registerUser } from '../api/api';

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function login(email, senha) {
    setLoading(true);
    setError('');
    try {
      const user = await loginUser(email, senha);
      return user;
    } catch (err) {
      setError(err.message || 'Erro ao fazer login');
      return null;
    } finally {
      setLoading(false);
    }
  }

  async function register(dados) {
    setLoading(true);
    setError('');
    try {
      const user = await registerUser(dados);
      return user;
    } catch (err) {
      setError(err.message || 'Erro ao criar conta');
      return null;
    } finally {
      setLoading(false);
    }
  }

  return { login, register, loading, error };
}
