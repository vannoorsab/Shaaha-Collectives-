import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/policies")({
  component: Policies,
});

function Policies() {
  return (
    <div className="mx-auto max-w-[800px] px-6 py-16">
      <h1 className="font-display text-4xl mb-12 text-center">Policies & Support</h1>
      
      <div className="space-y-12">
        <section>
          <h2 className="font-button text-sm uppercase tracking-widest font-bold mb-4 text-[var(--rose-gold)]">Shipping Policy</h2>
          <div className="text-sm text-foreground/80 space-y-3 font-sans leading-relaxed">
            <p>All orders are processed within 1 to 2 business days (excluding weekends and holidays) after receiving your order confirmation email. You will receive another notification when your order has shipped.</p>
            <p><strong>Domestic Shipping (India):</strong> We offer free express shipping on all domestic orders. Deliveries typically take 3-5 business days depending on your location.</p>
            <p><strong>International Shipping:</strong> We offer international shipping via DHL Express. Shipping charges for your order will be calculated and displayed at checkout.</p>
          </div>
        </section>

        <section>
          <h2 className="font-button text-sm uppercase tracking-widest font-bold mb-4 text-[var(--rose-gold)]">Returns & Exchanges</h2>
          <div className="text-sm text-foreground/80 space-y-3 font-sans leading-relaxed">
            <p>We accept returns up to 7 days after delivery, if the item is unused and in its original condition, and we will refund the full order amount minus the shipping costs for the return.</p>
            <p>In the event that your order arrives damaged in any way, please email us as soon as possible at care@shaahacollectives.com with your order number and a photo of the item's condition. We address these on a case-by-case basis but will try our best to work towards a satisfactory solution.</p>
          </div>
        </section>

        <section>
          <h2 className="font-button text-sm uppercase tracking-widest font-bold mb-4 text-[var(--rose-gold)]">Privacy Policy</h2>
          <div className="text-sm text-foreground/80 space-y-3 font-sans leading-relaxed">
            <p>We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.</p>
            <p>We collect your personal data such as Identity Data, Contact Data, and Financial Data strictly for processing your orders, providing customer support, and, if you opt-in, sending marketing communications.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
