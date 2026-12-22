/** Builds links that open WhatsApp or the mail app with a message already written. Nothing is sent from the site. */
export const whatsappLink = (text: string, number: string | null) =>
  `https://wa.me/${(number ?? '').replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

export const mailLink = (email: string, subject: string, body: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
