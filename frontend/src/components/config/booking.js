// src/components/config/booking.js
// Pega aquí la URL principal del channel manager cuando te la entreguen
export const BOOKING_URL = '';

// Opcional: si el motor entrega un enlace distinto por habitación
const ROOM_BOOKING_URLS = {
  // 'lenga': 'https://...',
  // 'cerro-castillo': 'https://...',
  // 'notro': 'https://...',
};

export function openBooking(roomId) {
  const targetUrl = (roomId && ROOM_BOOKING_URLS[roomId]) || BOOKING_URL;

  if (!targetUrl) {
    console.info('URL de reservas pendiente de configurar:', roomId || 'general');
    return;
  }

  window.open(targetUrl, '_blank', 'noopener,noreferrer');
}