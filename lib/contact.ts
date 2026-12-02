/**
 * Contato do WOD Fotos mostrado no site (rodapé, página do fotógrafo, remover fotos).
 * Preencha na Vercel quando tiver o canal:
 *   NEXT_PUBLIC_CONTACT_WHATSAPP = só números, com DDI e DDD (ex.: 5531999999999)
 *   NEXT_PUBLIC_CONTACT_EMAIL    = e-mail de contato (padrão: wodfotos@gmail.com)
 * Sem WhatsApp configurado, o site mostra o e-mail e o Instagram.
 */
export const INSTAGRAM = "wodfotos";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM}`;

const digits = (process.env.NEXT_PUBLIC_CONTACT_WHATSAPP ?? "").replace(/\D/g, "");
export const WHATSAPP = digits.length >= 12 ? digits : "";
export const WHATSAPP_URL = WHATSAPP ? `https://wa.me/${WHATSAPP}` : "";

const email = (process.env.NEXT_PUBLIC_CONTACT_EMAIL || "wodfotos@gmail.com").trim();
export const CONTACT_EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? email : "";

/** Melhor canal para falar com o WOD Fotos: WhatsApp, depois e-mail, depois Instagram. */
export function contactHref(text?: string) {
  if (WHATSAPP_URL) return text ? `${WHATSAPP_URL}?text=${encodeURIComponent(text)}` : WHATSAPP_URL;
  if (CONTACT_EMAIL) return `mailto:${CONTACT_EMAIL}`;
  return INSTAGRAM_URL;
}
