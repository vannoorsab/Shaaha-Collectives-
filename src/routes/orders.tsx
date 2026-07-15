import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { useStore, Order } from '@/lib/store'
import { supabase } from '@/lib/supabase'
import { Package, Download, Clock, CheckCircle } from 'lucide-react'

export const Route = createFileRoute('/orders')({
  component: OrdersComponent,
})

function OrdersComponent() {
  const store = useStore()
  const [dbOrders, setDbOrders] = useState<Order[]>([])
  
  useEffect(() => {
    if (!store.isLoggedIn || !store.loggedInPhone) return;

    const fetchOrders = async () => {
      const { data } = await supabase
        .from('orders')
        .select('*')
        .eq('customer_phone', store.loggedInPhone)
        .order('created_at', { ascending: false });
        
      if (data) {
        // Map DB snake_case names if needed, but they are stored as JSON for items
        setDbOrders(data as any);
      }
    };

    fetchOrders();

    const subscription = supabase
      .channel('public:orders')
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'orders',
        filter: `customer_phone=eq.${store.loggedInPhone}`
      }, (payload) => {
        // On any change, just refetch to ensure consistent state
        fetchOrders();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, [store.isLoggedIn, store.loggedInPhone]);
  
  if (!store.isLoggedIn) {
    return (
      <div className="py-24 px-6 max-w-[1200px] mx-auto min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-serif text-[var(--brown)] mb-6">Please Login to view orders</h1>
        <button onClick={() => store.setLoginOpen(true)} className="bg-[#f06292] text-white px-8 py-3 rounded-md hover:bg-[#e91e63] transition-colors">
          Login
        </button>
      </div>
    )
  }

  return (
    <div className="py-16 px-6 max-w-[1000px] mx-auto min-h-[60vh]">
      <h1 className="text-3xl md:text-4xl font-serif text-[var(--brown)] mb-10">My Orders</h1>
      
      {dbOrders.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-xl border border-gray-100">
          <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h2 className="text-xl font-medium text-[var(--brown)] mb-2">No orders yet</h2>
          <p className="text-sm text-gray-500 mb-6">You haven't placed any orders yet.</p>
          <Link to="/collections" className="bg-[#f06292] text-white px-8 py-3 rounded-md hover:bg-[#e91e63] transition-colors inline-block">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {dbOrders.map(order => (
            <div key={order.id} className="border border-[var(--border)]/40 rounded-xl overflow-hidden bg-white shadow-sm">
              <div className="bg-[var(--cream)]/30 border-b border-[var(--border)]/40 p-4 md:p-6 flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 flex-1">
                  <div>
                    <p className="text-xs text-gray-500 mb-1 uppercase font-bold tracking-wider">Order ID</p>
                    <p className="font-mono text-sm font-medium">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1 uppercase font-bold tracking-wider">Date</p>
                    <p className="text-sm">{new Date(order.date || (order as any).created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1 uppercase font-bold tracking-wider">Total</p>
                    <p className="text-sm font-medium font-serif">₹{order.total.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1 uppercase font-bold tracking-wider">Status</p>
                    <div className="flex items-center gap-1.5">
                      {order.status === 'Processing' ? <Clock size={14} className="text-orange-500" /> : <CheckCircle size={14} className="text-green-500" />}
                      <span className={`text-sm font-medium ${order.status === 'Processing' ? 'text-orange-600' : 'text-green-600'}`}>{order.status}</span>
                    </div>
                  </div>
                </div>
                <Link to={`/invoice/${order.id}`} className="flex items-center gap-2 text-sm border border-[var(--border)] px-4 py-2 rounded-lg hover:bg-[var(--brown)] hover:text-white transition-colors shrink-0">
                  <Download size={16} /> Invoice
                </Link>
              </div>
              
              <div className="p-4 md:p-6">
                <div className="space-y-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden shrink-0">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-center">
                        <p className="text-sm font-medium text-[var(--brown)]">{item.product.name}</p>
                        <p className="text-xs text-gray-500 mt-1">Qty: {item.quantity}</p>
                      </div>
                      <div className="flex items-center">
                        <p className="text-sm font-serif">₹{(item.product.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <div className="mt-10 text-center">
            <Link
              to="/collections"
              className="bg-[var(--rose-gold)] hover:bg-[var(--brown)] text-white px-8 py-3.5 rounded-full font-button text-xs uppercase font-bold tracking-widest transition-colors inline-block cursor-pointer shadow-md"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
