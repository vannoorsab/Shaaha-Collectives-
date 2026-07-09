import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { 
  Package, TrendingUp, Users, Clock, CheckCircle, Search, RefreshCw, X
} from 'lucide-react';
import { toast } from 'sonner';
import logoHorizontal from "@/assets/logo-horizontal-transparent.png";

export const Route = createFileRoute('/admin')({
  component: AdminDashboard,
});

function AdminDashboard() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  const fetchOrders = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (error) {
      toast.error("Failed to load orders");
      console.error(error);
    } else {
      setOrders(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchOrders();
    }
  }, [isAuthenticated]);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', id);
      
    if (error) {
      toast.error("Failed to update status");
    } else {
      toast.success(`Order ${id} marked as ${newStatus}`);
      fetchOrders();
    }
  };

  // Simple password protection (Hardcoded for demo)
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin123") {
      setIsAuthenticated(true);
      toast.success("Welcome, Admin");
    } else {
      toast.error("Incorrect password");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[var(--background)] flex flex-col items-center justify-center p-6">
        <img src={logoHorizontal} alt="Logo" className="h-16 mb-8" />
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-[var(--border)]/30 w-full max-w-md">
          <h1 className="text-2xl font-display text-center mb-6">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-[var(--border)] p-3 rounded-xl focus:outline-none focus:border-[var(--rose-gold)]"
                placeholder="Enter admin password (admin123)"
              />
            </div>
            <button type="submit" className="w-full bg-black text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[var(--rose-gold)] transition-colors">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(search.toLowerCase()) || 
    (o.customer_phone && o.customer_phone.includes(search))
  );

  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const pendingOrders = orders.filter(o => o.status === 'Processing').length;

  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-12">
      {/* Admin Header */}
      <header className="bg-white border-b border-[var(--border)]/20 sticky top-0 z-30">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logoHorizontal} alt="Logo" className="h-8" />
            <span className="text-[10px] font-bold uppercase tracking-widest bg-black text-white px-2 py-1 rounded">Admin Panel</span>
          </div>
          <button onClick={() => setIsAuthenticated(false)} className="text-xs font-bold uppercase tracking-widest text-red-500 hover:text-red-700">
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-6 py-8">
        
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-[var(--border)]/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[var(--rose-gold)]/10 flex items-center justify-center text-[var(--rose-gold)]">
              <TrendingUp size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-foreground/60 mb-1">Total Revenue</p>
              <h3 className="text-2xl font-display">₹{totalRevenue.toLocaleString()}</h3>
            </div>
          </div>
          
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-[var(--border)]/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
              <Package size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-foreground/60 mb-1">Total Orders</p>
              <h3 className="text-2xl font-display">{orders.length}</h3>
            </div>
          </div>
          
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-[var(--border)]/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500">
              <Clock size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-foreground/60 mb-1">Processing</p>
              <h3 className="text-2xl font-display">{pendingOrders}</h3>
            </div>
          </div>
          
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-[var(--border)]/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <CheckCircle size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-foreground/60 mb-1">Completed</p>
              <h3 className="text-2xl font-display">{orders.filter(o => o.status === 'Delivered').length}</h3>
            </div>
          </div>
        </div>

        {/* Orders Table Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-[var(--border)]/10 overflow-hidden">
          <div className="p-5 border-b border-[var(--border)]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl font-display">Recent Transactions</h2>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
                <input 
                  type="text" 
                  placeholder="Search by ID or Phone..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 pr-4 py-2 text-sm border border-[var(--border)]/40 rounded-full focus:outline-none focus:border-[var(--rose-gold)] w-64"
                />
                {search && (
                  <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-black">
                    <X size={14} />
                  </button>
                )}
              </div>
              <button onClick={fetchOrders} className="p-2 border border-[var(--border)]/40 rounded-full hover:bg-gray-50 flex items-center gap-2 text-xs font-bold">
                <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 text-[10px] uppercase tracking-widest text-foreground/60">
                  <th className="p-4 font-bold">Order ID</th>
                  <th className="p-4 font-bold">Date</th>
                  <th className="p-4 font-bold">Customer</th>
                  <th className="p-4 font-bold">Items</th>
                  <th className="p-4 font-bold">Total</th>
                  <th className="p-4 font-bold">Status</th>
                  <th className="p-4 font-bold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading && orders.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-foreground/50 text-sm">
                      <RefreshCw size={24} className="animate-spin mx-auto mb-2 text-[var(--rose-gold)]" />
                      Loading orders from Supabase...
                    </td>
                  </tr>
                ) : filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-foreground/50 text-sm">
                      No orders found.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map(order => (
                    <tr key={order.id} className="border-b border-[var(--border)]/5 hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 text-sm font-medium">{order.id}</td>
                      <td className="p-4 text-sm text-foreground/70">
                        {new Date(order.created_at).toLocaleDateString()} <br/>
                        <span className="text-[10px] text-foreground/40">{new Date(order.created_at).toLocaleTimeString()}</span>
                      </td>
                      <td className="p-4 text-sm">
                        {order.customer_phone}
                      </td>
                      <td className="p-4">
                        <div className="flex -space-x-2">
                          {(order.items || []).slice(0, 3).map((item: any, i: number) => (
                            <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-gray-100" title={`${item.quantity}x ${item.product?.name}`}>
                              <img src={item.product?.img} alt="" className="w-full h-full object-cover" />
                            </div>
                          ))}
                          {(order.items?.length || 0) > 3 && (
                            <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[9px] font-bold">
                              +{(order.items?.length || 0) - 3}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="p-4 font-bold">
                        ₹{Number(order.total).toLocaleString()}
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider ${
                          order.status === 'Processing' ? 'bg-amber-100 text-amber-700' :
                          order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                          'bg-emerald-100 text-emerald-700'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <select 
                          value={order.status}
                          onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                          className="text-xs border border-[var(--border)]/30 rounded p-1.5 focus:outline-none focus:border-[var(--rose-gold)] bg-transparent"
                        >
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
