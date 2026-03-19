'use client';
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import ExpenseChart from '../../components/ExpenseChart';

export default function DashboardPage() {
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState<any>(null);
  const [transactions, setTransactions] = useState([]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('EXPENSE');
  const router = useRouter();

  const fetchTransactions = useCallback(async () => {
    if (!selectedAccount) return;
    const token = localStorage.getItem('token');
    const res = await fetch(`/api/transactions/${selectedAccount.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setTransactions(data);
  }, [selectedAccount]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/auth');
      return;
    }
    fetch('/api/accounts', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setAccounts(data));
  }, [router]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const handleAddTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    await fetch('/api/transactions', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify({ 
        accountId: selectedAccount.id, 
        categoryId: 'some-category-id', // Simplificação
        description, 
        amount: parseFloat(amount), 
        type,
        date: new Date()
      }),
    });
    setDescription('');
    setAmount('');
    fetchTransactions();
  };

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-1 bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-semibold mb-4">Suas Contas</h2>
          {accounts.map((acc: any) => (
            <button 
              key={acc.id} 
              onClick={() => setSelectedAccount(acc)}
              className={`w-full p-3 mb-2 rounded-lg text-left ${selectedAccount?.id === acc.id ? 'bg-gray-200' : 'bg-gray-100 hover:bg-gray-200'}`}
            >
              {acc.name} - R$ {acc.balance}
            </button>
          ))}
        </div>

        <div className="col-span-2 bg-white p-6 rounded-xl shadow-sm">
          {selectedAccount && (
            <div className="mb-6">
              <ExpenseChart transactions={transactions} />
              <form onSubmit={handleAddTransaction} className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold mb-2">Nova Transação</h3>
                <div className="flex gap-2">
                  <input placeholder="Descrição" value={description} onChange={(e) => setDescription(e.target.value)} className="p-2 border rounded" required />
                  <input type="number" placeholder="Valor" value={amount} onChange={(e) => setAmount(e.target.value)} className="p-2 border rounded" required />
                  <select value={type} onChange={(e) => setType(e.target.value)} className="p-2 border rounded">
                    <option value="EXPENSE">Despesa</option>
                    <option value="INCOME">Receita</option>
                  </select>
                  <button type="submit" className="p-2 bg-gray-900 text-white rounded">Adicionar</button>
                </div>
              </form>
            </div>
          )}

          <h2 className="font-semibold mb-4">Transações {selectedAccount ? `- ${selectedAccount.name}` : ''}</h2>
          {transactions.map((tx: any) => (
            <div key={tx.id} className="flex justify-between p-3 border-b">
              <span>{tx.description}</span>
              <span className={tx.type === 'INCOME' ? 'text-green-600' : 'text-red-600'}>
                {tx.type === 'INCOME' ? '+' : '-'} R$ {tx.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
