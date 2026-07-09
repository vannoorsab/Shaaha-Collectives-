import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/shipping')({
  component: PageComponent,
})

function PageComponent() {
  return (
    <div className="py-24 px-6 max-w-[1000px] mx-auto min-h-[60vh]">
      <h1 className="text-4xl font-serif text-[var(--brown)] mb-12 text-center">SHIPPING POLICY</h1>
      <div className="text-[var(--brown)]/80 mx-auto text-left leading-relaxed space-y-6 text-sm">
        <p>Shipping is free for prepaid orders Pan India. For Cash on Delivery orders, an additional Rs.150/- will be charged at checkout.</p>
        <p>Orders cannot be shipped to PO boxes or military addresses; rural domestic addresses require one or more additional days to deliver. Orders requiring any customization will require additional time and will be delivered in around 10 working days. For customization, get in touch with us on shaahacollectives.com or WhatsApp us on 6364039168</p>
        <p>Orders are delivered within 3-5 working days. In unusual cases, there may be delays on account of unexpected conditions.</p>
        <p>We endeavour to ship your order within 3-10 working days from the date of receipt of order.</p>
        <p>Estimated delivery date will be provided but the date is not supposed to be considered final, that's just an approximate date of delivery.</p>
        <p>We are not responsible for delays caused due to natural calamities, strikes & other unavoidable circumstances. If you think that your package was tampered with or is damaged in any way, please refuse to take the delivery of the package and call us on 6364039168 or email us at shaahacollectives@mail, mentioning your order number. We shall look into it and dispatch a replacement delivery as soon as possible.</p>
        <p>To ensure that your order reaches you quickly and in good condition, we only ship through reputed courier agencies. We have tied up with BlueDart & Delhivery for local shipment couriers. If you believe that the packaging is tampered with or damaged, before accepting delivery of the goods, please refuse to take delivery of the package, and WhatsApp our help desk +91 6364039168</p>
      </div>
    </div>
  )
}
