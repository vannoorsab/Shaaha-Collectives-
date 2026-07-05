import os

template = """import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/{route}')({
  component: PageComponent,
})

function PageComponent() {
  return (
    <div className="py-24 px-6 max-w-[1200px] mx-auto min-h-[60vh]">
      <h1 className="text-4xl font-serif text-[var(--brown)] mb-8 text-center">{title}</h1>
      <div className="text-[var(--brown)]/80 max-w-2xl mx-auto text-center leading-relaxed">
        <p>This page is currently under construction. Please check back later.</p>
      </div>
    </div>
  )
}
"""

pages = {
    'tribe': 'Shaaha Tribe',
    'press': 'Press',
    'blogs': 'Blogs',
    'contact': 'Contact Us',
    'showrooms': 'Showrooms',
    'privacy': 'Privacy Policy',
    'terms': 'Terms & Conditions',
    'shipping': 'Shipping Policy',
    'returns': 'Return/Exchange & Refund',
    'faq': 'FAQ',
    'cancellation': 'Cancellation Policy'
}

for route, title in pages.items():
    path = f'src/routes/{route}.tsx'
    if not os.path.exists(path):
        with open(path, 'w') as f:
            f.write(template.replace('{route}', route).replace('{title}', title))
        print(f"Created {path}")

print("Done generating pages.")
