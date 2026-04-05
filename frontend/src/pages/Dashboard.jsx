import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import api from '../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [trends, setTrends] = useState([]);
  const [recent, setRecent] = useState([]);
  const [recentPage, setRecentPage] = useState(1);
  const [totalRecentPages, setTotalRecentPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCore = async () => {
      try {
        const [sumRes, trendRes] = await Promise.all([
          api.get('/dashboard/summary').catch(() => ({ data: { data: null } })),
          api.get('/dashboard/trends').catch(() => ({ data: { data: [] } })),
        ]);
        
        setSummary(sumRes.data?.data || { totalIncome: 0, totalExpenses: 0, netBalance: 0 });
        setTrends(trendRes.data?.data || []);
      } catch (err) {
        setError('Failed to fetch dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchCore();
  }, []);

  useEffect(() => {
    const fetchRecent = async () => {
      try {
        const res = await api.get(`/dashboard/recent?page=${recentPage}&limit=5`);
        setRecent(res.data?.data || []);
        setTotalRecentPages(res.data?.pagination?.totalPages || 1);
      } catch (err) { }
    };
    fetchRecent();
  }, [recentPage]);

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div style={{ color: 'var(--danger)' }}>{error}</div>;

  const chartData = {
    labels: trends.map((t) => t.month).reverse(),
    datasets: [
      {
        label: 'Income',
        data: trends.map((t) => t.income).reverse(),
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
        tension: 0.4,
      },
      {
        label: 'Expense',
        data: trends.map((t) => t.expense).reverse(),
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.5)',
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: '#f1f1f2' }
      }
    },
    scales: {
      y: { ticks: { color: '#909095' }, grid: { color: 'rgba(255,255,255,0.05)' } },
      x: { ticks: { color: '#909095' }, grid: { color: 'rgba(255,255,255,0.05)' } }
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Dashboard Overview</h1>
      
      <div className="dashboard-grid">
        <div className="glass-card stat-card">
          <div className="stat-card-title">Total Income</div>
          <div className="stat-card-value" style={{ color: 'var(--success)' }}>
            Rs. {summary.totalIncome?.toLocaleString() || 0}
          </div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-card-title">Total Expenses</div>
          <div className="stat-card-value" style={{ color: 'var(--danger)' }}>
            Rs. {summary.totalExpenses?.toLocaleString() || 0}
          </div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-card-title">Net Balance</div>
          <div className="stat-card-value" style={{ color: summary.netBalance >= 0 ? '#fff' : 'var(--danger)' }}>
            Rs. {summary.netBalance?.toLocaleString() || 0}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        {trends.length > 0 && (
          <div className="glass-card" style={{ padding: '1.5rem', height: '400px' }}>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Monthly Trends</h3>
            <div style={{ height: 'calc(100% - 40px)' }}>
              <Line options={chartOptions} data={chartData} />
            </div>
          </div>
        )}

        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Recent Transactions</h3>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((tx) => (
                  <tr key={tx._id}>
                    <td>{new Date(tx.date).toLocaleDateString()}</td>
                    <td style={{ textTransform: 'capitalize' }}>{tx.category}</td>
                    <td>
                      <span className={`badge badge-${tx.type}`}>
                        {tx.type}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600 }}>Rs. {tx.amount.toLocaleString()}</td>
                    <td>{tx.notes}</td>
                  </tr>
                ))}
                {recent.length === 0 && (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No recent transactions.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
            <button 
              className="btn btn-outline" 
              disabled={recentPage <= 1} 
              onClick={() => setRecentPage(p => p - 1)}
            >
              Previous
            </button>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Page {recentPage} of {totalRecentPages}
            </span>
            <button 
              className="btn btn-outline" 
              disabled={recentPage >= totalRecentPages} 
              onClick={() => setRecentPage(p => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
