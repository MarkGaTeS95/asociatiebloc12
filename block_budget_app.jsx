import React, { useState, useEffect } from 'react';
import { Plus, Eye, EyeOff, TrendingUp, TrendingDown, AlertCircle, CheckCircle, Clock, BarChart3, FileText, Zap, Users, Home } from 'lucide-react';

const BlockBudgetApp = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [adminPassword, setAdminPassword] = useState('');
  
  const [transactions, setTransactions] = useState([
    { id: 1, type: 'income', category: 'Cotizații', amount: 7200, date: '2024-03-01', apartment: 'Apartamente', description: '80 lei × 90 apt', status: 'completed', approvals: 3, document: null, addedBy: 'Admin', timestamp: '2024-03-01 10:00' },
    { id: 2, type: 'income', category: 'Închirieri Scara 1', amount: 800, date: '2024-03-01', apartment: 'Spațiu comercial', description: 'Venit din închiriere', status: 'completed', approvals: 3, document: null, addedBy: 'Admin', timestamp: '2024-03-01 10:05' },
    { id: 3, type: 'income', category: 'Închirieri Scara 2', amount: 800, date: '2024-03-01', apartment: 'Spațiu comercial', description: 'Venit din închiriere', status: 'completed', approvals: 3, document: null, addedBy: 'Admin', timestamp: '2024-03-01 10:10' },
    { id: 4, type: 'income', category: 'Închirieri Scara 3', amount: 800, date: '2024-03-01', apartment: 'Spațiu comercial', description: 'Venit din închiriere', status: 'completed', approvals: 3, document: null, addedBy: 'Admin', timestamp: '2024-03-01 10:15' },
    { id: 5, type: 'expense', category: 'Reparații', amount: 450, date: '2024-03-02', apartment: 'Scara 1', description: 'Reparație robinet apă', status: 'approved', approvals: 2, document: 'Factura_robinet.pdf', addedBy: 'Admin', timestamp: '2024-03-02 14:30' },
    { id: 6, type: 'expense', category: 'Întreținere', amount: 120, date: '2024-03-03', apartment: 'Comun', description: 'Curățenie scări', status: 'completed', approvals: 1, document: 'Bon_curatenie.pdf', addedBy: 'Admin', timestamp: '2024-03-03 09:00' },
  ]);

  const [newTransaction, setNewTransaction] = useState({
    type: 'expense',
    category: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    apartment: '',
    description: '',
    document: null
  });

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Schimbarea țevilor - Scara 1',
      budget: 15000,
      spent: 3200,
      status: 'in_progress',
      startDate: '2024-03-01',
      estimatedEnd: '2024-05-31',
      stages: [
        { name: 'Evaluare și planificare', cost: 0, completed: true },
        { name: 'Achiziție materiale', cost: 1800, completed: true, invoice: 'Factura_materiale.pdf' },
        { name: 'Execuție lucrări', cost: 1400, completed: true, invoice: 'Factura_lucrari.pdf' },
        { name: 'Finalizare și testare', cost: 0, completed: false }
      ],
      description: 'Înlocuire țevi vechi cu țevi noi în Scara 1'
    },
    {
      id: 2,
      name: 'Renovare hall intrare - Scara 2',
      budget: 8000,
      spent: 0,
      status: 'pending',
      startDate: '2024-04-01',
      estimatedEnd: '2024-06-30',
      stages: [],
      description: 'Vopsire, parchet, iluminat'
    }
  ]);

  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [showNotificationSettings, setShowNotificationSettings] = useState(false);

  // Calculate totals
  const incomeTotal = transactions
    .filter(t => t.type === 'income' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenseTotal = transactions
    .filter(t => t.type === 'expense' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = incomeTotal - expenseTotal;

  const handleLogin = (e) => {
    e.preventDefault();
    if (adminPassword === 'admin123') {
      setIsLoggedIn(true);
      setUserRole('admin');
      setAdminPassword('');
    } else {
      alert('Parola incorectă!');
    }
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!newTransaction.category || !newTransaction.amount || !newTransaction.apartment) {
      alert('Completați toate câmpurile!');
      return;
    }

    const transaction = {
      id: Math.max(...transactions.map(t => t.id), 0) + 1,
      ...newTransaction,
      amount: parseFloat(newTransaction.amount),
      status: parseFloat(newTransaction.amount) > 500 ? 'pending' : 'approved',
      approvals: parseFloat(newTransaction.amount) > 500 ? 0 : 1,
      addedBy: 'Admin',
      timestamp: new Date().toLocaleString('ro-RO')
    };

    setTransactions([transaction, ...transactions]);
    setNewTransaction({
      type: 'expense',
      category: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      apartment: '',
      description: '',
      document: null
    });
    alert('Tranzacție adăugată! WhatsApp notificare trimisă.');
  };

  const approveTransaction = (id) => {
    setTransactions(transactions.map(t => {
      if (t.id === id) {
        const newApprovals = t.approvals + 1;
        const newStatus = newApprovals >= 2 ? 'completed' : 'approved';
        return { ...t, approvals: newApprovals, status: newStatus };
      }
      return t;
    }));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'text-emerald-600 bg-emerald-50';
      case 'approved': return 'text-blue-600 bg-blue-50';
      case 'pending': return 'text-amber-600 bg-amber-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'completed': return 'Finalizat';
      case 'approved': return 'Aprobat';
      case 'pending': return 'În așteptare';
      default: return 'Necunoscut';
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=DM+Sans:wght@400;500;600&display=swap');
          * { font-family: 'DM Sans', sans-serif; }
          .title { font-family: 'Space Grotesk', sans-serif; }
        `}</style>
        <div className="w-full max-w-md">
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">
            <div className="flex justify-center mb-8">
              <div className="p-3 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg">
                <Home className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <h1 className="title text-3xl font-bold text-white text-center mb-2">
              Block Budget
            </h1>
            <p className="text-center text-slate-300 mb-8 text-sm">
              Gestionare transparentă pentru blocul tău
            </p>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Parola Administrator
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 transition"
                    placeholder="Introduceți parola"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold rounded-lg hover:from-cyan-300 hover:to-blue-400 transition transform hover:scale-105"
              >
                Autentificare
              </button>
            </form>

            <div className="mt-8 p-4 bg-white/5 border border-white/10 rounded-lg">
              <p className="text-xs text-slate-400">
                <strong className="text-slate-300">Demo:</strong> Parola: admin123
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=DM+Sans:wght@400;500;600&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        .title { font-family: 'Space Grotesk', sans-serif; }
        .tab-active { border-b-2 border-blue-500; color: #0f172a; font-weight: 600; }
        .tab-inactive { color: #64748b; }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg">
                <Home className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="title text-2xl font-bold text-slate-900">Block Budget</h1>
                <p className="text-xs text-slate-500">Transparență totală pentru bloc</p>
              </div>
            </div>
            <button
              onClick={() => { setIsLoggedIn(false); setUserRole(null); }}
              className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition"
            >
              Deconectare
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8 overflow-x-auto">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { id: 'transactions', label: 'Tranzacții', icon: Zap },
              { id: 'projects', label: 'Proiecte', icon: FileText },
              { id: 'audit', label: 'Audit Trail', icon: AlertCircle }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 border-transparent flex items-center gap-2 transition ${
                    activeTab === tab.id ? 'tab-active' : 'tab-inactive'
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-700 font-semibold">Venituri Lunare</h3>
                  <div className="p-2 bg-emerald-200 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-emerald-600" />
                  </div>
                </div>
                <p className="title text-3xl font-bold text-emerald-600">9.600 lei</p>
                <p className="text-xs text-slate-600 mt-2">Cotizații (7.200) + Închirieri (2.400)</p>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-rose-50 border border-red-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-700 font-semibold">Cheltuieli Lunare</h3>
                  <div className="p-2 bg-red-200 rounded-lg">
                    <TrendingDown className="w-5 h-5 text-red-600" />
                  </div>
                </div>
                <p className="title text-3xl font-bold text-red-600">{expenseTotal} lei</p>
                <p className="text-xs text-slate-600 mt-2">Reparații, întreținere, proiecte</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-slate-700 font-semibold">Sold Curent</h3>
                  <div className="p-2 bg-blue-200 rounded-lg">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
                <p className="title text-3xl font-bold text-blue-600">{balance.toLocaleString('ro-RO')} lei</p>
                <p className="text-xs text-slate-600 mt-2">Venituri minus cheltuieli</p>
              </div>
            </div>

            {/* Projects Overview */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h2 className="title text-xl font-bold text-slate-900 mb-6">Proiecte în Curs</h2>
              <div className="space-y-4">
                {projects.map(project => (
                  <div key={project.id} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-slate-900">{project.name}</h3>
                        <p className="text-sm text-slate-600">{project.description}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        project.status === 'in_progress' 
                          ? 'bg-blue-100 text-blue-700' 
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {project.status === 'in_progress' ? 'În progres' : 'În așteptare'}
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 mb-2">
                      <div 
                        className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(project.spent / project.budget) * 100}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-sm text-slate-600">
                      <span>Cheltuit: <strong>{project.spent.toLocaleString('ro-RO')} lei</strong></span>
                      <span>Buget: <strong>{project.budget.toLocaleString('ro-RO')} lei</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Transparency Message */}
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 rounded-xl p-6">
              <div className="flex gap-4">
                <div className="p-3 bg-cyan-200 rounded-lg h-fit">
                  <CheckCircle className="w-5 h-5 text-cyan-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">100% Transparență</h3>
                  <p className="text-sm text-slate-600">Fiecare tranzacție este înregistrată, aprobată și documentată. Toți locuitorii pot vedea unde se duc banii.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TRANSACTIONS TAB */}
        {activeTab === 'transactions' && (
          <div className="space-y-8">
            {/* Add Transaction Form */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h2 className="title text-xl font-bold text-slate-900 mb-6">Adaugă Tranzacție</h2>
              <form onSubmit={handleAddTransaction} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Tip</label>
                  <select
                    value={newTransaction.type}
                    onChange={(e) => setNewTransaction({...newTransaction, type: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="expense">Cheltuială</option>
                    <option value="income">Venit</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Categorie</label>
                  <select
                    value={newTransaction.category}
                    onChange={(e) => setNewTransaction({...newTransaction, category: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Selectați categorie</option>
                    {newTransaction.type === 'expense' ? (
                      <>
                        <option value="Reparații">Reparații</option>
                        <option value="Întreținere">Întreținere</option>
                        <option value="Utilități">Utilități</option>
                        <option value="Salarii">Salarii personal</option>
                      </>
                    ) : (
                      <>
                        <option value="Cotizații">Cotizații</option>
                        <option value="Închirieri">Închirieri</option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Sumă (lei)</label>
                  <input
                    type="number"
                    value={newTransaction.amount}
                    onChange={(e) => setNewTransaction({...newTransaction, amount: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Data</label>
                  <input
                    type="date"
                    value={newTransaction.date}
                    onChange={(e) => setNewTransaction({...newTransaction, date: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Locație/Scară</label>
                  <input
                    type="text"
                    value={newTransaction.apartment}
                    onChange={(e) => setNewTransaction({...newTransaction, apartment: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="ex: Scara 1, Comun"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Descriere</label>
                  <input
                    type="text"
                    value={newTransaction.description}
                    onChange={(e) => setNewTransaction({...newTransaction, description: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="ex: Reparație robinet"
                  />
                </div>

                <button
                  type="submit"
                  className="md:col-span-2 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-blue-700 transition flex items-center justify-center gap-2"
                >
                  <Plus size={20} /> Adaugă Tranzacție
                </button>
              </form>
            </div>

            {/* Transactions List */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
              <div className="p-6 border-b border-slate-200">
                <h2 className="title text-xl font-bold text-slate-900">Istoric Tranzacții</h2>
              </div>
              <div className="divide-y divide-slate-200">
                {transactions.map(transaction => (
                  <div key={transaction.id} className="p-6 hover:bg-slate-50 transition">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-900">{transaction.category}</h3>
                        <p className="text-sm text-slate-600">{transaction.description}</p>
                        <p className="text-xs text-slate-500 mt-1">
                          {transaction.apartment} • {new Date(transaction.date).toLocaleDateString('ro-RO')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`title text-lg font-bold ${transaction.type === 'income' ? 'text-emerald-600' : 'text-slate-900'}`}>
                          {transaction.type === 'income' ? '+' : '-'}{transaction.amount.toLocaleString('ro-RO')} lei
                        </p>
                        <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                          {getStatusText(transaction.status)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-500 bg-slate-50 p-3 rounded-lg">
                      <span>Aprobări: {transaction.approvals}/3</span>
                      <span>De: {transaction.addedBy}</span>
                      <span>{transaction.timestamp}</span>
                      {transaction.document && <span className="text-blue-600 font-medium">📄 {transaction.document}</span>}
                    </div>

                    {transaction.status === 'approved' && (
                      <button
                        onClick={() => approveTransaction(transaction.id)}
                        className="mt-3 px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-lg hover:bg-blue-200 transition"
                      >
                        ✓ Aprobă
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {activeTab === 'projects' && (
          <div className="space-y-8">
            {projects.map(project => (
              <div key={project.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-200 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="title text-xl font-bold text-slate-900">{project.name}</h2>
                      <p className="text-sm text-slate-600 mt-1">{project.description}</p>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      project.status === 'in_progress'
                        ? 'bg-blue-200 text-blue-700'
                        : 'bg-amber-200 text-amber-700'
                    }`}>
                      {project.status === 'in_progress' ? '⚙️ În progres' : '⏳ Planificat'}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-slate-600">Buget</p>
                      <p className="title text-lg font-bold text-slate-900">{project.budget.toLocaleString('ro-RO')} lei</p>
                    </div>
                    <div>
                      <p className="text-slate-600">Cheltuit</p>
                      <p className="title text-lg font-bold text-slate-900">{project.spent.toLocaleString('ro-RO')} lei</p>
                    </div>
                    <div>
                      <p className="text-slate-600">Rămas</p>
                      <p className="title text-lg font-bold text-emerald-600">{(project.budget - project.spent).toLocaleString('ro-RO')} lei</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-slate-700">Progress</span>
                      <span className="text-sm font-bold text-slate-600">{Math.round((project.spent / project.budget) * 100)}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${(project.spent / project.budget) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-slate-900">Etape</h3>
                    {project.stages.length > 0 ? (
                      project.stages.map((stage, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                          <div className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                            stage.completed ? 'bg-emerald-500' : 'bg-slate-300'
                          }`}>
                            {stage.completed ? '✓' : '○'}
                          </div>
                          <div className="flex-1">
                            <p className={`font-medium ${stage.completed ? 'text-slate-600' : 'text-slate-900'}`}>
                              {stage.name}
                            </p>
                            <div className="flex justify-between items-center mt-1">
                              <span className="text-sm text-slate-600">{stage.cost.toLocaleString('ro-RO')} lei</span>
                              {stage.invoice && <span className="text-xs text-blue-600 font-medium">📄 {stage.invoice}</span>}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-slate-500 text-sm italic">Nicio etapă completată încă</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* AUDIT TRAIL TAB */}
        {activeTab === 'audit' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h2 className="title text-xl font-bold text-slate-900 mb-6">Jurnal de Audit</h2>
              <div className="space-y-4">
                {transactions.map((t, idx) => (
                  <div key={t.id} className="flex gap-4 pb-4 border-b border-slate-200 last:border-0">
                    <div className={`w-2 h-12 rounded-full ${t.type === 'income' ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-slate-900">{t.category}</span>
                        <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded">
                          {t.type === 'income' ? 'Venit' : 'Cheltuială'}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600">{t.description}</p>
                      <div className="flex justify-between items-center mt-2 text-xs text-slate-500">
                        <span>{t.apartment}</span>
                        <span>{t.timestamp}</span>
                        <span>👤 {t.addedBy}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-slate-900">{t.amount.toLocaleString('ro-RO')} lei</p>
                      <span className={`inline-block text-xs font-medium mt-1 px-2 py-1 rounded ${getStatusColor(t.status)}`}>
                        {getStatusText(t.status)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="font-semibold text-slate-900 mb-2">ℹ️ Informații Audit</h3>
              <ul className="text-sm text-slate-700 space-y-1">
                <li>✓ Fiecare tranzacție este înregistrată cu data și ora exactă</li>
                <li>✓ Se urmărește cine a adăugat fiecare item</li>
                <li>✓ Cheltuielile mari necesită aprobări multiple</li>
                <li>✓ Documentele sunt atașate ca dovadă</li>
                <li>✓ Nimic nu poate fi șters - doar marcat ca anulat</li>
              </ul>
            </div>
          </div>
        )}
      </main>

      {/* Floating Action Button for WhatsApp */}
      <button
        onClick={() => setShowNotificationSettings(!showNotificationSettings)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition transform hover:scale-110 flex items-center justify-center"
        title="Notificări WhatsApp"
      >
        💬
      </button>

      {/* WhatsApp Settings Modal */}
      {showNotificationSettings && (
        <div className="fixed bottom-24 right-8 bg-white border border-slate-200 rounded-xl p-4 shadow-xl w-80">
          <h3 className="font-semibold text-slate-900 mb-3">Notificări WhatsApp</h3>
          <p className="text-sm text-slate-600 mb-3">Grupa va primi notificări automate pentru:</p>
          <ul className="text-sm text-slate-700 space-y-1 mb-4">
            <li>✓ Noi tranzacții adăugate</li>
            <li>✓ Aprobări cheltuieli</li>
            <li>✓ Rapoarte lunare</li>
            <li>✓ Alertas importante</li>
          </ul>
          <input
            type="text"
            placeholder="ID Grup WhatsApp"
            value={whatsappNumber}
            onChange={(e) => setWhatsappNumber(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm mb-3"
          />
          <button className="w-full py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition text-sm">
            Conectează WhatsApp
          </button>
        </div>
      )}
    </div>
  );
};

export default BlockBudgetApp;
