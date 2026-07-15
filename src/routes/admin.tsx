import { createFileRoute } from '@tanstack/react-router';
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { 
  Package, TrendingUp, Users, Clock, CheckCircle, Search, RefreshCw, X, ChevronDown, ChevronUp, MapPin, Plus, Trash2, Edit, CreditCard, Download
} from 'lucide-react';
import { toast } from 'sonner';
import logoHorizontal from "@/assets/logo-horizontal-transparent.png";
import { useStore } from '@/lib/store';

export const Route = createFileRoute('/admin')({
  component: AdminDashboard,
});

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'orders' | 'products'>('orders');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined" && localStorage.getItem("isAdminAuthenticated") === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "Shaaha@1428" && (password === "admin123" || password === "Shaaha@1428")) {
      setIsAuthenticated(true);
      if (typeof window !== "undefined") {
        localStorage.setItem("isAdminAuthenticated", "true");
      }
      toast.success("Welcome, Admin");
    } else {
      toast.error("Incorrect username or password");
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
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">Username</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full border border-[var(--border)] p-3 rounded-xl focus:outline-none focus:border-[var(--rose-gold)]"
                placeholder="Enter admin username"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-[var(--border)] p-3 rounded-xl focus:outline-none focus:border-[var(--rose-gold)]"
                placeholder="Enter admin password"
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

  return (
    <div className="min-h-screen bg-[#f8f9fa] pb-12">
      <header className="bg-white border-b border-[var(--border)]/20 sticky top-0 z-30">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logoHorizontal} alt="Logo" className="h-8" />
            <span className="text-[10px] font-bold uppercase tracking-widest bg-black text-white px-2 py-1 rounded">Admin Panel</span>
          </div>
          
          <div className="flex space-x-8">
             <button 
                onClick={() => setActiveTab('orders')}
                className={`text-sm font-bold uppercase tracking-wider ${activeTab === 'orders' ? 'text-black border-b-2 border-black' : 'text-gray-400'}`}
             >
                Orders
             </button>
             <button 
                onClick={() => setActiveTab('products')}
                className={`text-sm font-bold uppercase tracking-wider ${activeTab === 'products' ? 'text-black border-b-2 border-black' : 'text-gray-400'}`}
             >
                Products
             </button>
          </div>

          <button onClick={() => {
            setIsAuthenticated(false);
            if (typeof window !== "undefined") {
              localStorage.removeItem("isAdminAuthenticated");
            }
          }} className="text-xs font-bold uppercase tracking-widest text-red-500 hover:text-red-700">
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-6 py-8">
         {activeTab === 'orders' ? <OrdersManager /> : <ProductsManager />}
      </main>
    </div>
  );
}

function OrdersManager() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  const fetchOrders = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (error) {
      toast.error("Failed to load orders");
    } else {
      setOrders(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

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
  const handleDeleteOrder = async (id: string) => {
    if (!window.confirm(`Are you sure you want to delete order ${id}?`)) return;
    
    const { error } = await supabase
      .from('orders')
      .delete()
      .eq('id', id);
      
    if (error) {
      toast.error("Failed to delete order");
    } else {
      toast.success("Order deleted successfully");
      fetchOrders();
    }
  };
  const [dateFilter, setDateFilter] = useState("All");

  const downloadCSV = () => {
    if (filteredOrders.length === 0) {
      toast.error("No orders found to download");
      return;
    }
    const headers = ["Order ID", "Date", "Customer Name", "Phone", "Total Price (INR)", "Status", "Payment Method", "Payment Status", "Items"];
    const rows = filteredOrders.map(o => {
      const date = new Date(o.created_at || Date.now()).toLocaleDateString();
      const name = o.delivery_address?.fullName || "Guest";
      const phone = o.customer_phone || "";
      const total = o.total;
      const status = o.status;
      const paymentMethod = o.payment_method || o.delivery_address?.paymentMethod || "Google Pay";
      const paymentStatus = o.payment_status || o.delivery_address?.paymentStatus || "Paid";
      const itemsStr = o.items?.map((item: any) => `${item.product.name} (Qty: ${item.quantity})`).join("; ") || "";
      return [
        o.id,
        date,
        `"${name.replace(/"/g, '""')}"`,
        `"${phone}"`,
        total,
        status,
        paymentMethod,
        paymentStatus,
        `"${itemsStr.replace(/"/g, '""')}"`
      ];
    });
    const csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Shaaha_Orders_Report_${dateFilter === "All" ? "AllTime" : dateFilter}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.id.toLowerCase().includes(search.toLowerCase()) || 
                          (o.customer_phone && o.customer_phone.includes(search)) ||
                          (o.delivery_address && o.delivery_address.fullName?.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === "All" || o.status === statusFilter;
    
    let matchesDate = true;
    if (dateFilter !== "All") {
      const now = new Date();
      const oDate = new Date(o.created_at || Date.now());
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      if (dateFilter === "Today") {
        matchesDate = oDate >= todayStart;
      } else if (dateFilter === "Week") {
        const weekStart = new Date(todayStart.getTime() - 7 * 24 * 60 * 60 * 1000);
        matchesDate = oDate >= weekStart;
      } else if (dateFilter === "Month") {
        const monthStart = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
        matchesDate = oDate >= monthStart;
      }
    }
    return matchesSearch && matchesStatus && matchesDate;
  });

  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const pendingOrders = orders.filter(o => o.status === 'Processing').length;

  return (
    <>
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
            </div>
             <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="py-2 pl-3 pr-8 text-sm border border-[var(--border)]/40 rounded-full focus:outline-none focus:border-[var(--rose-gold)] bg-transparent font-medium"
            >
              <option value="All">All Status</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>
            
            <select 
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="py-2 pl-3 pr-8 text-sm border border-[var(--border)]/40 rounded-full focus:outline-none focus:border-[var(--rose-gold)] bg-transparent font-medium"
            >
              <option value="All">All Time</option>
              <option value="Today">Today</option>
              <option value="Week">This Week</option>
              <option value="Month">This Month</option>
            </select>

            <button 
              onClick={downloadCSV}
              className="px-4 py-2 text-sm bg-[var(--rose-gold)] hover:bg-[var(--brown)] text-white font-bold rounded-full flex items-center gap-2 transition-colors cursor-pointer"
              title="Download Filtered Report"
            >
              <Download size={14} /> Export CSV
            </button>
            <button onClick={fetchOrders} className="p-2 border border-[var(--border)]/40 rounded-full hover:bg-gray-50 flex items-center gap-2 text-xs font-bold">
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-[10px] uppercase tracking-widest text-foreground/50">
                <th className="p-4 font-bold">Order Details</th>
                <th className="p-4 font-bold">Customer</th>
                <th className="p-4 font-bold">Total</th>
                <th className="p-4 font-bold">Status</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-foreground/50">No orders found.</td>
                </tr>
              ) : (
                filteredOrders.map(order => {
                  const isExpanded = expandedOrderId === order.id;
                  const date = new Date(order.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                  
                  return (
                    <React.Fragment key={order.id}>
                      <tr className={`border-b border-[var(--border)]/10 hover:bg-gray-50/50 transition-colors ${isExpanded ? 'bg-gray-50/50' : ''}`}>
                        <td className="p-4">
                          <p className="font-bold text-sm">{order.id}</p>
                          <p className="text-xs text-foreground/50 mt-1">{date}</p>
                        </td>
                        <td className="p-4">
                          <p className="font-medium text-sm">{order.delivery_address?.fullName || "Guest"}</p>
                          <p className="text-xs text-foreground/50 mt-1">{order.customer_phone}</p>
                        </td>
                        <td className="p-4 font-medium">₹{order.total}</td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                            ${order.status === 'Processing' ? 'bg-amber-100 text-amber-700' : 
                              order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' : 
                              'bg-emerald-100 text-emerald-700'}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <select 
                              value={order.status}
                              onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                              className="text-xs border border-[var(--border)]/40 rounded p-1"
                            >
                              <option value="Processing">Processing</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                            </select>
                            <button 
                              onClick={() => handleDeleteOrder(order.id)}
                              className="p-1.5 text-red-500 hover:bg-red-50 rounded-full"
                              title="Delete Order"
                            >
                              <Trash2 size={16} />
                            </button>
                            <button 
                              onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                              className="p-1 hover:bg-black/5 rounded"
                            >
                              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </button>
                          </div>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr className="bg-gray-50/50 border-b border-[var(--border)]/10">
                          <td colSpan={5} className="p-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4 bg-white rounded-xl border border-[var(--border)]/10">
                              <div>
                                <h4 className="text-xs font-bold uppercase tracking-widest text-foreground/50 mb-4">Items</h4>
                                <div className="space-y-4">
                                  {order.items?.map((item: any, i: number) => (
                                    <div key={i} className="flex items-center gap-3">
                                      <div className="w-12 h-12 bg-gray-100 rounded-md overflow-hidden">
                                        <img src={item.product.img} alt={item.product.name} className="w-full h-full object-cover" />
                                      </div>
                                      <div>
                                        <p className="text-sm font-medium">{item.product.name}</p>
                                        <p className="text-xs text-foreground/60">Qty: {item.quantity} × ₹{item.product.price}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <h4 className="text-xs font-bold uppercase tracking-widest text-foreground/50 mb-4 flex items-center gap-2">
                                  <MapPin size={14} /> Delivery Address
                                </h4>
                                {order.delivery_address ? (
                                  <div className="text-sm text-foreground/80 space-y-1">
                                    <p className="font-medium text-black">{order.delivery_address.fullName}</p>
                                    <p>{order.delivery_address.flat || ""}{order.delivery_address.flat && ", "}{order.delivery_address.area || order.delivery_address.streetAddress || ""}</p>
                                    <p>{order.delivery_address.city}, {order.delivery_address.state} {order.delivery_address.pincode}</p>
                                  </div>
                                ) : (
                                  <p className="text-sm text-foreground/50">No address provided.</p>
                                )}

                                <h4 className="text-xs font-bold uppercase tracking-widest text-foreground/50 mt-6 mb-3 flex items-center gap-2">
                                  <CreditCard size={14} /> Payment Details
                                </h4>
                                <div className="text-sm text-foreground/80 space-y-1 bg-gray-50 p-3 rounded-lg border">
                                  <p><span className="font-medium text-black">Payment Method:</span> {order.payment_method || order.delivery_address?.paymentMethod || "Google Pay"}</p>
                                  <p className="flex items-center gap-2">
                                    <span className="font-medium text-black">Payment Status:</span> 
                                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${order.payment_status === 'Paid' || order.delivery_address?.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                      {order.payment_status || order.delivery_address?.paymentStatus || "Paid"}
                                    </span>
                                  </p>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function ProductsManager() {
  const store = useStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);

  const defaultForm = {
    id: `p${Math.floor(Math.random()*10000)}`,
    name: '',
    category: 'Earrings',
    price: '',
    tag: 'New',
    description: '',
    img: '', // Uploaded dynamically
    images: [],
    isTrending: false,
    isNewArrival: true,
    isBestSeller: false,
    details: {
      netQuantity: '1',
      countryOfOrigin: 'India',
      importedBy: 'Shaaha collectives, Banglore',
      careInstructions: 'Store in dry and Air tight Space\nAway from moisture\nAvoid rough usage.'
    }
  };

  const [formData, setFormData] = useState<any>(defaultForm);

  const categories = ["Earrings", "Necklaces", "Rings", "Bangles", "Chokers", "Bridal Sets"];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData((prev: any) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleDetailChange = (key: string, value: string) => {
    setFormData((prev: any) => ({
      ...prev,
      details: {
        ...prev.details,
        [key]: value
      }
    }));
  };

  const handleEdit = (product: any) => {
    setFormData({
      ...product,
      images: Array.isArray(product.images) ? product.images : (product.img ? [product.img] : [])
    });
    setIsEditing(product.id);
    setShowAddForm(true);
    setSelectedImages([]);
  };

  const resetForm = () => {
    setFormData({ ...defaultForm, id: `p${Math.floor(Math.random()*10000)}` });
    setIsEditing(null);
    setShowAddForm(false);
    setSelectedImages([]);
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const uploadedUrls: string[] = [];

    // Handle Uploading Multiple Selected Images
    for (const file of selectedImages) {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(fileName, file);

      if (uploadError) {
        toast.error("Failed to upload image " + file.name + ": " + uploadError.message);
        continue;
      }
      
      const { data: publicUrlData } = supabase.storage.from('product-images').getPublicUrl(fileName);
      uploadedUrls.push(publicUrlData.publicUrl);
    }

    const existingImages = Array.isArray(formData.images) ? formData.images : (formData.img ? [formData.img] : []);
    const finalImages = [...existingImages, ...uploadedUrls];
    const mainImg = finalImages[0] || '/assets/product-1.jpg';

    const { reviews, created_at, ...savePayload } = {
      ...formData,
      price: Number(formData.price),
      originalPrice: Number(formData.price),
      isNewArrival: Boolean(formData.isNewArrival),
      isBestSeller: Boolean(formData.isBestSeller),
      isTrending: Boolean(formData.isTrending),
      img: mainImg,
      images: finalImages
    };

    if (isEditing) {
      const { error } = await supabase.from('products').update(savePayload).eq('id', isEditing);
      if (error) toast.error("Failed to update product: " + error.message);
      else toast.success("Product updated successfully!");
    } else {
      const { error } = await supabase.from('products').insert([savePayload]);
      if (error) toast.error("Failed to add product: " + error.message);
      else toast.success("Product added successfully!");
    }

    resetForm();
    store.fetchProducts(); // Refresh list
    setLoading(false);
  };

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) {
      toast.error("Failed to delete product");
    } else {
      toast.success("Product deleted!");
      store.fetchProducts();
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-display">Manage Products</h2>
        <button 
          onClick={() => showAddForm ? resetForm() : setShowAddForm(true)}
          className="bg-black text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2"
        >
          {showAddForm ? <X size={16} /> : <Plus size={16} />}
          {showAddForm ? "Cancel" : "Add Product"}
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-[var(--border)]/10 mb-8">
          <h3 className="text-lg font-bold mb-4">{isEditing ? "Edit Product" : "Add New Product"}</h3>
          <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">Product Name</label>
              <input required type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full border border-[var(--border)] p-3 rounded-lg" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">Category</label>
              <select name="category" value={formData.category} onChange={handleInputChange} className="w-full border border-[var(--border)] p-3 rounded-lg">
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">Price (₹)</label>
              <input required type="number" name="price" value={formData.price} onChange={handleInputChange} className="w-full border border-[var(--border)] p-3 rounded-lg" />
            </div>
            
             <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">Product Images (Upload Multiple)</label>
              
              {/* Drop/Browse Zone */}
              <div className="border-2 border-dashed border-[var(--border)] rounded-lg p-6 flex flex-col items-center justify-center bg-gray-50 relative min-h-[120px]">
                <p className="text-sm text-gray-500 font-medium">Drag & drop images here or click to browse</p>
                <p className="text-[10px] text-gray-400 mt-1">Supports multiple image uploads</p>
                <input 
                  type="file" 
                  multiple
                  accept="image/*"
                  onChange={(e) => e.target.files && setSelectedImages(prev => [...prev, ...Array.from(e.target.files!)])}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>

              {/* Thumbnails grid */}
              {((formData.images && formData.images.length > 0) || selectedImages.length > 0) && (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-4 mt-4 bg-gray-50 p-4 rounded-lg border">
                  
                  {/* Existing Images */}
                  {formData.images?.map((url: string, idx: number) => (
                    <div key={`existing-${idx}`} className="relative aspect-square rounded-md overflow-hidden bg-white border shadow-sm group">
                      <img src={url} alt={`Existing ${idx}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                          type="button" 
                          onClick={() => setFormData((prev: any) => ({ ...prev, images: prev.images.filter((_: any, i: number) => i !== idx) }))}
                          className="bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                          title="Remove image"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[8px] px-1 rounded">Saved</span>
                    </div>
                  ))}

                  {/* Selected Local Images */}
                  {selectedImages.map((file: File, idx: number) => (
                    <div key={`local-${idx}`} className="relative aspect-square rounded-md overflow-hidden bg-white border shadow-sm group">
                      <img src={URL.createObjectURL(file)} alt={`New ${idx}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                          type="button" 
                          onClick={() => setSelectedImages(prev => prev.filter((_, i) => i !== idx))}
                          className="bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                          title="Remove image"
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <span className="absolute bottom-1 left-1 bg-blue-600 text-white text-[8px] px-1 rounded">New</span>
                    </div>
                  ))}

                </div>
              )}
            </div>

             <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider mb-2">Description</label>
              <textarea required name="description" value={formData.description} onChange={handleInputChange} className="w-full border border-[var(--border)] p-3 rounded-lg h-24" />
            </div>

            <div className="md:col-span-2 flex flex-wrap gap-6 bg-gray-50 p-4 rounded-lg border border-[var(--border)]/10">
              <label className="flex items-center gap-2 cursor-pointer font-bold text-xs uppercase tracking-wider">
                <input 
                  type="checkbox" 
                  name="isNewArrival" 
                  checked={formData.isNewArrival} 
                  onChange={handleInputChange} 
                  className="rounded text-[var(--rose-gold)] focus:ring-[var(--rose-gold)]"
                />
                Show in New Arrivals
              </label>
              <label className="flex items-center gap-2 cursor-pointer font-bold text-xs uppercase tracking-wider">
                <input 
                  type="checkbox" 
                  name="isBestSeller" 
                  checked={formData.isBestSeller} 
                  onChange={handleInputChange} 
                  className="rounded text-[var(--rose-gold)] focus:ring-[var(--rose-gold)]"
                />
                Show in Best Sellers
              </label>
              <label className="flex items-center gap-2 cursor-pointer font-bold text-xs uppercase tracking-wider">
                <input 
                  type="checkbox" 
                  name="isTrending" 
                  checked={formData.isTrending} 
                  onChange={handleInputChange} 
                  className="rounded text-[var(--rose-gold)] focus:ring-[var(--rose-gold)]"
                />
                Show in Trending Now
              </label>
            </div>

            {/* Standard Info Details */}
            <div className="md:col-span-2 bg-blue-50/50 p-4 rounded-lg border border-blue-100/50">
               <h4 className="text-sm font-bold mb-4">Standard Info</h4>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider mb-1 text-gray-500">Net Quantity</label>
                    <input type="text" value={formData.details?.netQuantity || ''} onChange={(e) => handleDetailChange('netQuantity', e.target.value)} className="w-full border p-2 rounded bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider mb-1 text-gray-500">Country of Origin</label>
                    <input type="text" value={formData.details?.countryOfOrigin || ''} onChange={(e) => handleDetailChange('countryOfOrigin', e.target.value)} className="w-full border p-2 rounded bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider mb-1 text-gray-500">Imported By</label>
                    <input type="text" value={formData.details?.importedBy || ''} onChange={(e) => handleDetailChange('importedBy', e.target.value)} className="w-full border p-2 rounded bg-white" />
                  </div>
               </div>
               <div className="mt-4">
                 <label className="block text-xs uppercase tracking-wider mb-1 text-gray-500">Care Instructions</label>
                 <textarea value={formData.details?.careInstructions || ''} onChange={(e) => handleDetailChange('careInstructions', e.target.value)} className="w-full border p-2 rounded bg-white h-20" />
               </div>
            </div>

            {/* Dynamic Category Details */}
            <div className="md:col-span-2 bg-gray-50 p-4 rounded-lg border border-[var(--border)]/10">
              <h4 className="text-sm font-bold mb-4">Category Specific Details ({formData.category})</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {formData.category === 'Earrings' && (
                  <>
                    <div>
                       <label className="block text-xs uppercase tracking-wider mb-1 text-gray-500">Colors</label>
                       <select onChange={(e) => handleDetailChange('color', e.target.value)} value={formData.details?.color || ''} className="w-full border p-2 rounded bg-white">
                         <option value="">Select Color...</option>
                         <option value="Pink">Pink</option>
                         <option value="Blue">Blue</option>
                         <option value="Green">Green</option>
                         <option value="Red">Red</option>
                         <option value="Merun">Merun</option>
                         <option value="Silver">Silver</option>
                         <option value="Black">Black</option>
                         <option value="White">White</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-xs uppercase tracking-wider mb-1 text-gray-500">Style/Type</label>
                       <select onChange={(e) => handleDetailChange('style', e.target.value)} value={formData.details?.style || ''} className="w-full border p-2 rounded bg-white">
                         <option value="">Select Style...</option>
                         <option value="Casual">Casual</option>
                         <option value="Traditional">Traditional</option>
                         <option value="Heavy/bridal">Heavy/Bridal</option>
                         <option value="Jumkhas">Jumkhas</option>
                         <option value="Western/Korean">Western/Korean</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-xs uppercase tracking-wider mb-1 text-gray-500">Material</label>
                       <select onChange={(e) => handleDetailChange('material', e.target.value)} value={formData.details?.material || ''} className="w-full border p-2 rounded bg-white">
                         <option value="">Select Material...</option>
                         <option value="Brass">Brass</option>
                         <option value="Copper">Copper</option>
                         <option value="Alloy Base Metals">Alloy Base Metals</option>
                         <option value="Beads">Beads</option>
                         <option value="Stones">Stones</option>
                         <option value="Pearls">Pearls</option>
                         <option value="Kundan">Kundan</option>
                       </select>
                    </div>
                    <div>
                       <label className="block text-xs uppercase tracking-wider mb-1 text-gray-500">Length/Width</label>
                       <input type="text" placeholder="e.g. L: 3.5, W: 1.5" value={formData.details?.dimensions || ''} onChange={(e) => handleDetailChange('dimensions', e.target.value)} className="w-full border p-2 rounded bg-white" />
                    </div>
                  </>
                )}
                {formData.category === 'Rings' && (
                  <>
                    <div>
                       <label className="block text-xs uppercase tracking-wider mb-1 text-gray-500">Ring Size</label>
                       <input type="text" value={formData.details?.size || ''} onChange={(e) => handleDetailChange('size', e.target.value)} className="w-full border p-2 rounded" />
                    </div>
                    <div>
                       <label className="block text-xs uppercase tracking-wider mb-1 text-gray-500">Diamond Cut</label>
                       <input type="text" value={formData.details?.cut || ''} onChange={(e) => handleDetailChange('cut', e.target.value)} className="w-full border p-2 rounded" />
                    </div>
                  </>
                )}
                {formData.category === 'Necklaces' && (
                  <>
                    <div>
                       <label className="block text-xs uppercase tracking-wider mb-1 text-gray-500">Chain Length</label>
                       <input type="text" value={formData.details?.chainLength || ''} onChange={(e) => handleDetailChange('chainLength', e.target.value)} className="w-full border p-2 rounded" />
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button disabled={loading} type="submit" className="bg-black text-white px-8 py-3 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-[var(--rose-gold)] transition-colors">
                {loading ? 'Saving...' : (isEditing ? 'Update Product' : 'Save Product')}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Product List */}
      <div className="bg-white rounded-2xl shadow-sm border border-[var(--border)]/10 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-[10px] uppercase tracking-widest text-foreground/50">
              <th className="p-4 font-bold">Product</th>
              <th className="p-4 font-bold">Category</th>
              <th className="p-4 font-bold">Price</th>
              <th className="p-4 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {store.products.map(p => (
              <tr key={p.id} className="border-b border-[var(--border)]/10 hover:bg-gray-50/50">
                <td className="p-4 flex items-center gap-4">
                   <img src={p.img} alt={p.name} className="w-10 h-10 rounded object-cover" />
                   <span className="font-bold text-sm">{p.name}</span>
                </td>
                <td className="p-4 text-sm text-foreground/70">{p.category}</td>
                <td className="p-4 font-medium">₹{p.price}</td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => handleEdit(p)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-full">
                      <Edit size={16} />
                    </button>
                    <button onClick={() => handleDeleteProduct(p.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-full">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {store.products.length === 0 && (
              <tr><td colSpan={4} className="p-8 text-center text-gray-500">No products found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
