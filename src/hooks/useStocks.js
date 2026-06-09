import { useState, useEffect } from 'react';
import { getStocks } from '../api/api';

const acoesPadrao = [
  { symbol: 'PETR4', name: 'Petrobras', price: 38.5, change: 1.2 },
  { symbol: 'VALE3', name: 'Vale', price: 62.3, change: -0.5 },
  { symbol: 'MGLU3', name: 'Magazine Luiza', price: 12.1, change: 2.3 },
  { symbol: 'ITUB4', name: 'Itaú Unibanco', price: 32.8, change: 0.8 },
  { symbol: 'BBDC4', name: 'Bradesco', price: 14.5, change: -0.3 },
];

export function useStocks() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadStocks();
  }, []);

  async function loadStocks() {
    setLoading(true);
    setError('');
    try {
      const data = await getStocks();
      setStocks(data);
    } catch (err) {
      setStocks(acoesPadrao);
    } finally {
      setLoading(false);
    }
  }

  return { stocks, loading, error, reload: loadStocks };
}
