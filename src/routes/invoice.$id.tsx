import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { useStore } from '@/lib/store'
import { supabase } from '@/lib/supabase'
import { Printer, ArrowLeft } from 'lucide-react'
import logoHorizontal from "@/assets/logo-horizontal-transparent.png"

export const Route = createFileRoute('/invoice/$id')({
  component: InvoiceComponent,
})

function InvoiceComponent() {
  const { id } = Route.useParams()
  const store = useStore()
  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrder = async () => {
      setLoading(true)
      // Check if it's in store first (as a quick cache)
      const cached = store.orders.find(o => o.id === id)
      if (cached) {
        setOrder(cached)
        setLoading(false)
        return
      }

      // If not, fetch from Supabase
      const { data } = await supabase
        .from('orders')
        .select('*')
        .eq('id', id)
        .maybeSingle()

      if (data) {
        setOrder({
          ...data,
          date: data.date || data.created_at
        })
      }
      setLoading(false)
    }

    fetchOrder()
  }, [id])

  if (loading) {
    return (
      <div className="py-24 text-center">
        <h1 className="text-xl font-display text-[var(--brown)] animate-pulse">Loading Invoice...</h1>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="py-24 text-center">
        <h1 className="text-2xl font-serif text-[var(--brown)]">Order not found</h1>
        <button onClick={() => window.history.back()} className="mt-4 text-[var(--rose-gold)] underline">Go back</button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 print:bg-white print:py-0 print:px-0">
      <div className="max-w-[800px] mx-auto mb-6 flex justify-between items-center print:hidden">
        <button onClick={() => window.history.back()} className="flex items-center gap-2 text-gray-600 hover:text-black">
          <ArrowLeft size={16} /> Back to Orders
        </button>
        <button onClick={() => window.print()} className="flex items-center gap-2 bg-[var(--brown)] text-white px-6 py-2.5 rounded-lg shadow-sm hover:bg-black transition-colors">
          <Printer size={16} /> Print / Save PDF
        </button>
      </div>
      
      <div className="max-w-[800px] mx-auto bg-white border border-gray-200 shadow-sm p-10 md:p-16 print:border-none print:shadow-none print:max-w-full print:p-8">
        {/* Header */}
        <div className="flex justify-between items-start border-b border-gray-200 pb-8 mb-8">
          <div>
            <img src={logoHorizontal} alt="Shaaha Collectives" className="w-48 object-contain mb-4" />
            <div className="text-xs text-gray-500 leading-relaxed">
              Shaaha Collectives<br/>
              Bengaluru, Karnataka<br/>
              care@shaahacollectives.com<br/>
              +91 63640 39168
            </div>
          </div>
          <div className="text-right">
            <h1 className="text-3xl font-serif text-[var(--brown)] mb-2">INVOICE</h1>
            <p className="font-mono text-sm mb-1">{order.id}</p>
            <p className="text-xs text-gray-500">Date: {new Date(order.date).toLocaleDateString('en-IN')}</p>
          </div>
        </div>

        {/* Billed To */}
        <div className="mb-10">
          <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Billed To</h2>
          <div className="text-sm text-gray-800">
            <p className="font-medium mb-1">Customer</p>
            <p>Phone: +91 {store.loggedInPhone || "N/A"}</p>
          </div>
        </div>

        {/* Items */}
        <table className="w-full text-sm text-left border-collapse mb-10">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-3 font-medium text-gray-500 uppercase tracking-wider text-xs">Item</th>
              <th className="py-3 font-medium text-gray-500 uppercase tracking-wider text-xs text-center w-24">Qty</th>
              <th className="py-3 font-medium text-gray-500 uppercase tracking-wider text-xs text-right w-32">Price</th>
              <th className="py-3 font-medium text-gray-500 uppercase tracking-wider text-xs text-right w-32">Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item, idx) => (
              <tr key={idx} className="border-b border-gray-100">
                <td className="py-4">
                  <div className="font-medium text-[var(--brown)]">{item.product.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{item.product.category}</div>
                </td>
                <td className="py-4 text-center">{item.quantity}</td>
                <td className="py-4 text-right font-serif">₹{item.product.price.toLocaleString()}</td>
                <td className="py-4 text-right font-serif font-medium">₹{(item.product.price * item.quantity).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="flex justify-end border-t-2 border-[var(--brown)] pt-6">
          <div className="w-64 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-serif">₹{order.items.reduce((s, i) => s + (i.product.price * i.quantity), 0).toLocaleString()}</span>
            </div>
            {order.items.reduce((s, i) => s + (i.product.price * i.quantity), 0) > order.total && (
              <div className="flex justify-between text-sm">
                <span className="text-green-600">Discount</span>
                <span className="text-green-600 font-serif">-₹{(order.items.reduce((s, i) => s + (i.product.price * i.quantity), 0) - order.total).toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold text-[var(--brown)] pt-3 border-t border-gray-200 mt-3">
              <span>Total</span>
              <span className="font-serif">₹{order.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-gray-200 text-center text-xs text-gray-400">
          Thank you for shopping with Shaaha Collectives!
        </div>
      </div>
    </div>
  )
}
