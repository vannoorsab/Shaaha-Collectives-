import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/terms')({
  component: PageComponent,
})

function PageComponent() {
  return (
    <div className="py-24 px-6 max-w-[1000px] mx-auto min-h-[60vh]">
      <h1 className="text-4xl font-serif text-[var(--brown)] mb-12 text-center">TERMS & CONDITIONS</h1>
      <div className="text-[var(--brown)]/80 mx-auto text-left leading-relaxed space-y-6 text-sm">
        <p>All offers are non-binding and may be revoked at any time, unless WE stated otherwise in writing. Any amendments made by SHAAHA in writing shall entail a new offer, automatically revoking the previous offer. Any amendments by Customer the offer will be deemed a new offer by Customer, which SHAAHA may accept or reject in its sole discretion. Offers will only be deemed accepted by SHAAHA if it does so in writing.</p>
        <p>Customer hereby understands and accepts that all samples, colours, drawings, models, figures, dimensions, weights or any other specifications for Products are estimates only, although we will use best efforts to ensure their accuracy. Small deviations, especially in colour tones, cannot be deemed a Defect of the Product.</p>
        <p>Product configurations and prices are subject to change at any time, and SHAAHA shall at all times be entitled to modify price lists, brochures, printed matter, quotations and other documents.</p>
        <p>All prices are exclusive of, and Customer shall pay, all taxes, duties, levies or fees, or other similar charges imposed on SHAAHA or Customer by any taxing authority (other than taxes imposed on SHAAHA's income), related to Customer's order, Unless customer has provided SHAAHA with an appropriate resale or exemption certificate for the delivery location. In case of changes in law such that a tax is levied that is or becomes irrecoverable with a consequent increase to the costs to SHAAHA of delivering the Products, whereby and to such an extent SHAAHA is entitled to increase its prices accordingly and retro-actively.</p>
        <p>The prices or fees quoted are in INR, or in another currency if stated by Attrangi in writing.</p>
        <p>All Agreements for the delivery of Products shall be treated as separate agreements.</p>
      </div>
    </div>
  )
}
