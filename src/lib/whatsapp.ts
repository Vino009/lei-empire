import { formatPrice } from "@/lib/format";
import { cartTotal, type CartItem } from "@/lib/cart";

export function buildOrderMessage(items: CartItem[], customerName?: string): string {
  const lines = [
    "Bonjour, je souhaite commander :",
    "",
    ...items.map((item) => {
      const variant = [item.size, item.color].filter(Boolean).join(" / ");
      return `- ${item.name}${variant ? ` (${variant})` : ""} x${item.quantity} — ${formatPrice(item.price * item.quantity)}`;
    }),
    "",
    `Total : ${formatPrice(cartTotal(items))}`,
  ];

  if (customerName) lines.push("", `Nom : ${customerName}`);

  return lines.join("\n");
}

export function buildQuoteMessage(input: {
  customerName: string;
  customerBrand?: string;
  packagingType: string;
  size?: string;
  color?: string;
  quantity: number;
}): string {
  const lines = [
    "Bonjour, je souhaite un devis pour du packaging personnalisé :",
    "",
    `Type : ${input.packagingType}`,
  ];

  if (input.size) lines.push(`Taille : ${input.size}`);
  if (input.color) lines.push(`Couleur : ${input.color}`);
  lines.push(`Quantité : ${input.quantity}`);
  if (input.customerBrand) lines.push(`Marque : ${input.customerBrand}`);
  lines.push("", `Nom : ${input.customerName}`);
  lines.push("", "(Mon logo a été envoyé via le formulaire de devis du site.)");

  return lines.join("\n");
}

export function getWhatsAppLink(phoneNumber: string, message: string): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
