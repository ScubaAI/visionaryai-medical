'use client';

import { MessageCircle } from 'lucide-react';

export default function WhatsAppFab() {
  const phone = "525616737467"; // Sin el + para la URL
  
  return (
    <a
      href={`https://wa.me/${phone}?text=Hola%20Visionary%20AI%2C%20me%20interesa%20su%20ecosistema%20médico`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all hover:scale-110 active:scale-95"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}
