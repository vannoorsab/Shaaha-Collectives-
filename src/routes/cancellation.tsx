import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/cancellation')({
  component: PageComponent,
})

function PageComponent() {
  return (
    <div className="py-24 px-6 max-w-[1200px] mx-auto min-h-[60vh]">
      <h1 className="text-4xl font-serif text-[var(--brown)] mb-8 text-center">Cancellation Policy</h1>
      <div className="text-[var(--brown)]/80 max-w-2xl mx-auto text-center leading-relaxed">
        <p>This page is currently under construction. Please check back later.</p>
      </div>
    </div>
  )
}
