// Pure helper functions - no server-only imports

export function formatPrice(price: number): string {
  if (price >= 10000000) {
    const cr = price / 10000000;
    return `₹${cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(1)} Cr`;
  }
  if (price >= 100000) {
    const l = price / 100000;
    return `₹${l % 1 === 0 ? l.toFixed(0) : l.toFixed(1)} L`;
  }
  return `₹${price.toLocaleString('en-IN')}`;
}

export function formatArea(area: number): string {
  return `${area.toLocaleString('en-IN')} Sq Ft`;
}

export function getWhatsAppUrl(message: string, phone: string = '918182838799'): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function getEmailUrl(subject: string, body: string, email: string = 'everythingsinurmind@gmail.com'): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getGoogleMapsUrl(location: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
}
