import React, { useState, useEffect, useContext } from 'react';
import { Search, Plus, Trash2, Edit } from 'lucide-react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import moment from 'moment';

const Transactions = () => {
  const { user } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // New transaction form
  const [form, setForm] = useState({ amount: '', type: 'expense', category: 'food', date: moment().format('YYYY-MM-DD'), notes: '' });

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/transactions?page=${page}&limit=10&search=${search}`);
      setTransactions(res.data.data);
      setTotalPages(Math.ceil(res.data.pagination.total / res.data.pagination.limit) || 1);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Debounce search slightly
    const delay = setTimeout(() => {
      fetchTransactions();
    }, 300);
    return () => clearTimeout(delay);
  }, [page, search]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) return;
    try {
      await api.delete(`/transactions/${id}`);
      fetchTransactions();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete');
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/transactions/${editingId}`, form);
      } else {
        await api.post('/transactions', form);
      }
      setShowModal(false);
      setEditingId(null);
      setForm({ amount: '', type: 'expense', category: 'food', date: moment().format('YYYY-MM-DD'), notes: '' });
      fetchTransactions();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save transaction');
    }
  };

  const handleEditClick = (tx) => {
    setEditingId(tx._id);
    setForm({
      amount: tx.amount,
      type: tx.type,
      category: tx.category,
      date: moment(tx.date).format('YYYY-MM-DD'),
      notes: tx.notes || ''
    });
    setShowModal(true);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Transactions</h1>
        
        {user?.role === 'admin' && (
          <button className="btn btn-primary" onClick={() => { setEditingId(null); setForm({ amount: '', type: 'expense', category: 'food', date: moment().format('YYYY-MM-DD'), notes: '' }); setShowModal(true); }}>
            <Plus size={18} /> New Transaction
          </button>
        )}
      </div>

      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', marginBottom: '1.5rem', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            className="input-field" 
            placeholder="Search by notes or category..." 
            style={{ paddingLeft: '2.5rem', background: 'var(--bg-primary)' }}
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>

        {loading ? (
          <div>Loading transactions...</div>
        ) : (
          <>
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Notes</th>
                    {user?.role === 'admin' && <th style={{ textAlign: 'right' }}>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx) => (
                    <tr key={tx._id}>
                      <td>{moment(tx.date).format('MMM DD, YYYY')}</td>
                      <td style={{ textTransform: 'capitalize' }}>{tx.category}</td>
                      <td>
                        <span className={`badge badge-${tx.type}`}>{tx.type}</span>
                      </td>
                      <td style={{ fontWeight: 600 }}>Rs. {tx.amount.toLocaleString()}</td>
                      <td>{tx.notes}</td>
                      {user?.role === 'admin' && (
                        <td style={{ textAlign: 'right' }}>
                          <button 
                            className="btn btn-outline" 
                            style={{ padding: '0.25rem 0.5rem', border: 'none', color: 'var(--text-primary)', marginRight: '0.5rem' }}
                            onClick={() => handleEditClick(tx)}
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            className="btn btn-outline" 
                            style={{ padding: '0.25rem 0.5rem', border: 'none', color: 'var(--danger)' }}
                            onClick={() => handleDelete(tx._id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                  {transactions.length === 0 && (
                    <tr>
                      <td colSpan={user?.role === 'admin' ? "6" : "5"} style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                        No transactions found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
              <button 
                className="btn btn-outline" 
                disabled={page <= 1} 
                onClick={() => setPage(p => p - 1)}
              >
                Previous
              </button>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Page {page} of {totalPages}
              </span>
              <button 
                className="btn btn-outline" 
                disabled={page >= totalPages} 
                onClick={() => setPage(p => p + 1)}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '2rem', background: 'var(--bg-secondary)' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>{editingId ? 'Edit Transaction' : 'Create Transaction'}</h2>
            <form onSubmit={handleCreate}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="input-group">
                  <label>Type</label>
                  <select className="input-field" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Amount</label>
                  <input type="number" step="0.01" min="0.01" className="input-field" required value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="input-group">
                  <label>Category</label>
                  <input type="text" className="input-field" required placeholder="e.g. food, rent, salary" value={form.category} onChange={e => setForm({...form, category: e.target.value})} />
                </div>
                <div className="input-group">
                  <label>Date</label>
                  <input type="date" className="input-field" required value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
                </div>
              </div>

              <div className="input-group">
                <label>Notes (optional)</label>
                <textarea className="input-field" rows="2" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})}></textarea>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingId ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;
