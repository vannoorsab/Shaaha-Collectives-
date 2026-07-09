import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/cancellation')({
  component: PageComponent,
})

function PageComponent() {
  return (
    <div className="py-24 px-6 max-w-[1000px] mx-auto min-h-[60vh]">
      <h1 className="text-4xl font-serif text-[var(--brown)] mb-12 text-center">CANCELLATION POLICY</h1>
      <div className="text-[var(--brown)]/80 mx-auto text-left leading-relaxed space-y-6 text-sm">
        <h2 className="text-lg font-bold">Cancellation before shipment:</h2>
        <p>If the order or the items that you want to cancel have not been shipped yet, you can whatsapp us on +91 6364039168.</p>
        <p>In such cases, the order will be cancelled and the money will be refunded to you within 3-4 business days after the cancellation request.</p>
        
        <h2 className="text-lg font-bold mt-8">Cancellation post shipment:</h2>
        <p>Once the order has been shipped, there can be no cancellations. For further assistance, whatsapp us on 6364039168 or mail us on shaahacollectives.com.</p>
      </div>
    </div>
  )
}
