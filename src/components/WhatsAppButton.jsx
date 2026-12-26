import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/gymData';

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    'Hello SYD FITNESS, I would like to enquire about memberships and a free trial session.'
  );
  const href = `https://wa.me/${BRAND.whatsappNumber}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="WhatsApp Enquiry"
    >
      <span className="whatsapp-dot" />
      <MessageCircle size={18} color="var(--gold)" />
      <span className="fab-label">WhatsApp Enquiry</span>
    </a>
  );
}
