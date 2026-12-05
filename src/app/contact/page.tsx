import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";

export const metadata = { title: "Contact Support | FreshCart" };

export default function ContactPage() {
  return (
    <main className="store-page wrap">
      <div className="breadcrumbs"><Link href="/">Home</Link><span>›</span>Contact support</div>
      <section className="contact-panel">
        <span className="green-kicker">WE&apos;RE HERE TO HELP</span>
        <h1>Contact FreshCart Support</h1>
        <p>Questions about an order or a product? Our support team is available around the clock.</p>
        <div className="contact-options">
          <a href="mailto:support@freshcart.com"><Mail/><span><b>Email us</b><small>support@freshcart.com</small></span><ArrowRight/></a>
          <a href="tel:+18001234567"><Phone/><span><b>Call us</b><small>+1 (800) 123-4567 · 24/7</small></span><ArrowRight/></a>
          <Link href="/profile/orders"><MessageCircle/><span><b>Order support</b><small>Review your order history</small></span><ArrowRight/></Link>
        </div>
      </section>
    </main>
  );
}
