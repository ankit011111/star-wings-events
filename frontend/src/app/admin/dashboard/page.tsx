'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  getBookings, getAnalytics, updateBookingStatus,
  getServices, createService, deleteService,
} from '@/lib/api';

const SIDEBAR_ITEMS = [
  { icon: '📊', label: 'Dashboard', key: 'dashboard' },
  { icon: '🗂️', label: 'Services', key: 'services' },
  { icon: '📋', label: 'Bookings', key: 'bookings' },
];

const STATUS_COLORS: Record<string, string> = {
  Pending: '#ffd65b',
  Confirmed: '#4ade80',
  Completed: '#a08e7b',
  Cancelled: '#ffb4ab',
};

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [analytics, setAnalytics] = useState<any>({ total: 0, pending: 0, confirmed: 0, completed: 0, popularServices: [] });
  const [bookings, setBookings] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [adminName, setAdminName] = useState('Admin');
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // New service form
  const [newService, setNewService] = useState({ title: '', description: '', category: 'Wedding Planning', imageUrl: '' });
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('sw_admin_token');
    if (!token) { router.push('/admin/login'); return; }
    setAdminName(localStorage.getItem('sw_admin_name') || 'Admin');
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [aRes, bRes, sRes] = await Promise.all([
        getAnalytics().catch(() => ({ data: {} })),
        getBookings().catch(() => ({ data: { bookings: [] } })),
        getServices().catch(() => ({ data: [] })),
      ]);
      setAnalytics(aRes.data || {});
      setBookings(bRes.data?.bookings || []);
      setServices(sRes.data || []);
    } catch { /* silent */ }
    setLoading(false);
  };

  const handleStatusUpdate = async (id: string, status: string) => {
    try {
      await updateBookingStatus(id, status);
      setBookings((prev) => prev.map((b) => b._id === id ? { ...b, status } : b));
    } catch { /* silent */ }
  };

  const handleAddService = async () => {
    try {
      await createService(newService);
      setNewService({ title: '', description: '', category: 'Wedding Planning', imageUrl: '' });
      setShowAddForm(false);
      fetchData();
    } catch { /* silent */ }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm('Delete this service?')) return;
    try { await deleteService(id); fetchData(); } catch { /* silent */ }
  };

  const handleLogout = () => {
    localStorage.removeItem('sw_admin_token');
    localStorage.removeItem('sw_admin_name');
    router.push('/admin/login');
  };

  const statCards = [
    { label: 'Total Bookings', value: analytics.total || 0, icon: '📋', color: '#ffb961' },
    { label: 'Pending', value: analytics.pending || 0, icon: '⏳', color: '#ffd65b' },
    { label: 'Confirmed', value: analytics.confirmed || 0, icon: '✅', color: '#4ade80' },
    { label: 'Completed', value: analytics.completed || 0, icon: '🏆', color: '#a08e7b' },
  ];

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#131313' }}>
      {/* ══ SIDEBAR ══ */}
      <aside className={`fixed md:relative z-40 w-64 min-h-screen flex flex-col transition-transform duration-300 
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
        style={{ backgroundColor: '#0E0E0E' }}>
        {/* Logo */}
        <div className="p-6 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, #ffb961, #d4870a)' }}>
            <span className="text-sm">⭐</span>
          </div>
          <div>
            <span className="font-serif font-bold text-gold-gradient">Star Wings</span>
            <p className="text-xs" style={{ color: '#a08e7b' }}>Admin Panel</p>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-4 py-4 space-y-1">
          {SIDEBAR_ITEMS.map((item) => (
            <button key={item.key}
              onClick={() => { setActiveTab(item.key); setSidebarOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200"
              style={{
                backgroundColor: activeTab === item.key ? 'rgba(212,135,10,0.12)' : 'transparent',
                color: activeTab === item.key ? '#ffb961' : '#cdc6b8',
                borderLeft: activeTab === item.key ? '3px solid #d4870a' : '3px solid transparent',
              }}>
              <span>{item.icon}</span> {item.label}
            </button>
          ))}
        </nav>

        {/* Admin profile + logout */}
        <div className="p-4" style={{ borderTop: '1px solid rgba(160,142,123,0.1)' }}>
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs"
                 style={{ background: 'linear-gradient(135deg, #ffb961, #d4870a)', color: '#2b1700' }}>
              SU
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate" style={{ color: '#e5e2e1' }}>{adminName}</p>
              <p className="text-xs" style={{ color: '#a08e7b' }}>Admin</p>
            </div>
          </div>
          <button onClick={handleLogout}
            className="w-full mt-2 px-4 py-2 rounded text-xs text-left transition-colors"
            style={{ color: '#ffb4ab' }}>
            🚪 Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* ══ MAIN CONTENT ══ */}
      <div className="flex-1 min-h-screen overflow-auto">
        {/* Top bar */}
        <header className="sticky top-0 z-20 px-6 py-4 flex items-center justify-between"
                style={{ backgroundColor: '#131313', borderBottom: '1px solid rgba(160,142,123,0.1)' }}>
          <div className="flex items-center gap-4">
            <button className="md:hidden text-xl" onClick={() => setSidebarOpen(true)} style={{ color: '#ffb961' }}>☰</button>
            <h2 className="font-serif text-xl font-bold" style={{ color: '#e5e2e1' }}>
              {activeTab === 'dashboard' ? 'Dashboard Overview' : activeTab === 'services' ? 'Service Management' : 'Booking Management'}
            </h2>
          </div>
          <button onClick={fetchData} className="text-sm px-4 py-2 rounded-lg transition-colors"
                  style={{ backgroundColor: '#2a2a2a', color: '#ffb961' }}>
            🔄 Refresh
          </button>
        </header>

        <div className="p-6">
          {loading ? (
            <div className="flex items-center justify-center py-32">
              <div className="w-10 h-10 border-2 rounded-full animate-spin" style={{ borderColor: '#2a2a2a', borderTopColor: '#ffb961' }} />
            </div>
          ) : (
            <>
              {/* ── DASHBOARD TAB ── */}
              {activeTab === 'dashboard' && (
                <div className="space-y-8">
                  {/* Stat cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {statCards.map((c) => (
                      <div key={c.label} className="glass-card rounded-xl p-6 relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: `linear-gradient(90deg, ${c.color}, transparent)` }} />
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>{c.label}</p>
                            <p className="font-serif text-3xl font-bold mt-2" style={{ color: c.color }}>{c.value}</p>
                          </div>
                          <span className="text-2xl">{c.icon}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Recent bookings */}
                  <div className="glass-card rounded-xl overflow-hidden">
                    <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(160,142,123,0.1)' }}>
                      <h3 className="font-serif text-lg font-bold" style={{ color: '#e5e2e1' }}>Recent Bookings</h3>
                      <button onClick={() => setActiveTab('bookings')} className="text-sm" style={{ color: '#ffd65b' }}>View All →</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr style={{ backgroundColor: '#1c1b1b' }}>
                            {['Client', 'Service', 'Date', 'Status'].map((h) => (
                              <th key={h} className="text-left px-6 py-3 text-xs tracking-widest uppercase" style={{ color: '#a08e7b' }}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {bookings.slice(0, 5).map((b: any) => (
                            <tr key={b._id} className="transition-colors" style={{ borderBottom: '1px solid rgba(160,142,123,0.06)' }}>
                              <td className="px-6 py-4" style={{ color: '#e5e2e1' }}>{b.clientName}</td>
                              <td className="px-6 py-4" style={{ color: '#cdc6b8' }}>{b.serviceCategory}</td>
                              <td className="px-6 py-4" style={{ color: '#cdc6b8' }}>
                                {new Date(b.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                              </td>
                              <td className="px-6 py-4">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                                  style={{ backgroundColor: `${STATUS_COLORS[b.status]}15`, color: STATUS_COLORS[b.status] }}>
                                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: STATUS_COLORS[b.status] }} />
                                  {b.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                          {bookings.length === 0 && (
                            <tr><td colSpan={4} className="px-6 py-12 text-center" style={{ color: '#a08e7b' }}>No bookings yet</td></tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Popular services */}
                  {analytics.popularServices?.length > 0 && (
                    <div className="glass-card rounded-xl p-6">
                      <h3 className="font-serif text-lg font-bold mb-4" style={{ color: '#e5e2e1' }}>Popular Services</h3>
                      <div className="space-y-4">
                        {analytics.popularServices.map((s: any) => (
                          <div key={s._id} className="flex items-center gap-4">
                            <span className="text-sm font-medium w-40 truncate" style={{ color: '#cdc6b8' }}>{s._id}</span>
                            <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: '#2a2a2a' }}>
                              <div className="h-full rounded-full"
                                style={{
                                  width: `${Math.min(100, (s.count / (analytics.total || 1)) * 100)}%`,
                                  background: 'linear-gradient(90deg, #d4870a, #ffb961)',
                                }} />
                            </div>
                            <span className="text-sm font-bold" style={{ color: '#ffb961' }}>{s.count}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ── SERVICES TAB ── */}
              {activeTab === 'services' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <p className="text-sm" style={{ color: '#a08e7b' }}>{services.length} services</p>
                    <button onClick={() => setShowAddForm(!showAddForm)} className="btn-gold text-sm px-5 py-2.5">
                      {showAddForm ? 'Cancel' : '+ Add Service'}
                    </button>
                  </div>

                  {showAddForm && (
                    <div className="glass-card rounded-xl p-6 space-y-4">
                      <h3 className="font-serif text-lg font-bold" style={{ color: '#ffb961' }}>New Service</h3>
                      <input className="input-gold" placeholder="Service Title" value={newService.title}
                        onChange={(e) => setNewService({ ...newService, title: e.target.value })} />
                      <textarea className="input-gold min-h-[80px]" placeholder="Description" value={newService.description}
                        onChange={(e) => setNewService({ ...newService, description: e.target.value })} />
                      <select className="input-gold bg-transparent" value={newService.category}
                        onChange={(e) => setNewService({ ...newService, category: e.target.value })}>
                        {['Wedding Planning', 'Manpower', 'Catering', 'Decoration', 'Birthday', 'Corporate Events'].map((c) => (
                          <option key={c} value={c} style={{ backgroundColor: '#2a2a2a' }}>{c}</option>
                        ))}
                      </select>
                      <input className="input-gold" placeholder="Image URL (optional)" value={newService.imageUrl}
                        onChange={(e) => setNewService({ ...newService, imageUrl: e.target.value })} />
                      <button onClick={handleAddService} className="btn-gold px-6 py-2.5">Save Service</button>
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((s: any) => (
                      <div key={s._id} className="glass-card rounded-xl p-6">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-serif font-bold" style={{ color: '#ffb961' }}>{s.title}</h4>
                          <button onClick={() => handleDeleteService(s._id)} className="text-sm px-2 py-1 rounded"
                            style={{ color: '#ffb4ab' }}>🗑️</button>
                        </div>
                        <span className="inline-block text-xs px-3 py-1 rounded-full mb-3"
                          style={{ backgroundColor: 'rgba(212,135,10,0.15)', color: '#ffb961' }}>{s.category}</span>
                        <p className="text-sm" style={{ color: '#cdc6b8' }}>{s.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── BOOKINGS TAB ── */}
              {activeTab === 'bookings' && (
                <div className="glass-card rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr style={{ backgroundColor: '#1c1b1b' }}>
                          {['Client', 'Phone', 'Service', 'Event Date', 'Guests', 'Status', 'Action'].map((h) => (
                            <th key={h} className="text-left px-5 py-3 text-xs tracking-widest uppercase whitespace-nowrap"
                                style={{ color: '#a08e7b' }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.map((b: any) => (
                          <tr key={b._id} style={{ borderBottom: '1px solid rgba(160,142,123,0.06)' }}>
                            <td className="px-5 py-4" style={{ color: '#e5e2e1' }}>{b.clientName}</td>
                            <td className="px-5 py-4" style={{ color: '#cdc6b8' }}>{b.phone}</td>
                            <td className="px-5 py-4" style={{ color: '#cdc6b8' }}>{b.serviceCategory}</td>
                            <td className="px-5 py-4 whitespace-nowrap" style={{ color: '#cdc6b8' }}>
                              {new Date(b.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </td>
                            <td className="px-5 py-4 text-center" style={{ color: '#cdc6b8' }}>{b.expectedGuests || '-'}</td>
                            <td className="px-5 py-4">
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                                style={{ backgroundColor: `${STATUS_COLORS[b.status]}15`, color: STATUS_COLORS[b.status] }}>
                                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: STATUS_COLORS[b.status] }} />
                                {b.status}
                              </span>
                            </td>
                            <td className="px-5 py-4">
                              <select className="text-xs rounded px-2 py-1 bg-transparent border"
                                style={{ borderColor: 'rgba(160,142,123,0.3)', color: '#cdc6b8' }}
                                value={b.status}
                                onChange={(e) => handleStatusUpdate(b._id, e.target.value)}>
                                {['Pending', 'Confirmed', 'Completed', 'Cancelled'].map((s) => (
                                  <option key={s} value={s} style={{ backgroundColor: '#2a2a2a' }}>{s}</option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        ))}
                        {bookings.length === 0 && (
                          <tr><td colSpan={7} className="px-6 py-12 text-center" style={{ color: '#a08e7b' }}>No bookings yet</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
