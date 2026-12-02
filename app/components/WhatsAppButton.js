import { WHATSAPP_CHAT_URL } from '../lib/business';
import { WhatsApp } from './icons';

/* Floating WhatsApp chat button, rendered once in the root layout so it is
   on every page. It sits bottom right. On mobile it shows the icon only and
   is lifted above the sticky quote bar so the two never overlap. */
export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_CHAT_URL}
      className="wa-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Quick Clean on WhatsApp"
    >
      <WhatsApp size={24} />
      <span className="wa-float-label">Chat with us</span>
    </a>
  );
}
