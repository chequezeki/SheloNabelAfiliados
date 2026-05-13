export const generateWhatsAppLink = (
  phone: string,
  product: string
) => {
  const message = `Hola, me interesa el producto ${product}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};