import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, CreditCard, Download } from 'lucide-react';

interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  date: string;
  category: string;
}

const Finances: React.FC = () => {
  const transactions: Transaction[] = [
    {
      id: "T001",
      description: "Inscriptions joueur - Septembre",
      amount: 2500000,
      type: "income",
      date: "30 Sept 2025",
      category: "Inscriptions"
    },
    {
      id: "T002", 
      description: "Sponsoring - Vodacom",
      amount: 5000000,
      type: "income",
      date: "28 Sept 2025",
      category: "Sponsoring"
    },
    {
      id: "T003",
      description: "Maintenance stade",
      amount: 800000,
      type: "expense", 
      date: "25 Sept 2025",
      category: "Infrastructure"
    },
    {
      id: "T004",
      description: "Arbitres - Ligue 1",
      amount: 1200000,
      type: "expense",
      date: "24 Sept 2025", 
      category: "Opérations"
    },
  ];

  const stats = {
    totalRevenue: 12500000,
    totalExpenses: 4500000,
    netProfit: 8000000,
    growth: 15.3
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Finances</h1>
          <p className="text-slate-500 text-sm">Suivi des revenus et dépenses de la fédération.</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center justify-center space-x-2 border border-slate-200 text-slate-600 px-4 py-2.5 rounded-lg font-medium hover:bg-slate-50 transition-colors">
            <Download size={18} />
            <span>Exporter</span>
          </button>
          <button className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors">
            <DollarSign size={18} />
            <span>Nouvelle transaction</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp size={24} className="text-green-600" />
            </div>
            <span className="text-sm font-medium text-green-600">+12%</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-1">
            {(stats.totalRevenue / 1000000).toFixed(1)}M
          </h3>
          <p className="text-sm text-slate-600">Revenus totaux</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
              <TrendingDown size={24} className="text-red-600" />
            </div>
            <span className="text-sm font-medium text-red-600">+8%</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-1">
            {(stats.totalExpenses / 1000000).toFixed(1)}M
          </h3>
          <p className="text-sm text-slate-600">Dépenses totales</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <DollarSign size={24} className="text-blue-600" />
            </div>
            <span className="text-sm font-medium text-green-600">+18%</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-1">
            {(stats.netProfit / 1000000).toFixed(1)}M
          </h3>
          <p className="text-sm text-slate-600">Bénéfice net</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <CreditCard size={24} className="text-purple-600" />
            </div>
            <span className="text-sm font-medium text-purple-600">+2.1%</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-1">{stats.growth}%</h3>
          <p className="text-sm text-slate-600">Croissance</p>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-lg font-semibold text-slate-800">Transactions récentes</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Description</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Catégorie</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Montant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-slate-800">{transaction.description}</p>
                      <p className="text-xs text-slate-400">{transaction.id}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-md font-medium">
                      {transaction.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{transaction.date}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`font-semibold ${
                      transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}
                      {(transaction.amount / 1000).toFixed(0)}K FCFA
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Finances;
