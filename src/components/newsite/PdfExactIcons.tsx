/**
 * Íconos 100% fieles al PDF original (PAGINA WEB LOS ROQUES NUEVO.pdf) en calidad vectorial 4K:
 * - Page 2: Cuadro foto (sol + 2 montañas + línea base) & Comillas inclinadas SF Pro exactas
 * - Page 3: Lancha deportiva exacta del PDF (PNG 10x limpio) & Pin de mapa sólido con base ovalada
 * - Page 4: Mano con bandeja sosteniendo estrella brillante (servicio VIP concierge)
 * - Page 5: Pez saltando hacia el anzuelo (pesca deportiva)
 * - Page 6: Llave gruesa diagonal exacta
 */

export function PdfSlantedQuotes({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 32" className={className} fill="currentColor" aria-hidden="true">
      <polygon points="8,2 18,2 12,30 2,30" />
      <polygon points="24,2 34,2 28,30 18,30" />
    </svg>
  );
}

export function PdfPhotoIcon({ className = "h-[20px] w-[20px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3.5" width="22" height="21" rx="4.2" />
      <circle cx="9.2" cy="9.5" r="2.3" />
      <path d="M3.5 18.2L9.2 13.4L14.8 18.8" />
      <path d="M12.4 16.4L18.4 11.2L24.5 16.6" />
      <line x1="3.2" y1="20.2" x2="24.8" y2="20.2" />
    </svg>
  );
}

export function PdfBoatIcon({ className = "h-[24px] w-auto" }: { className?: string }) {
  return (
    <img
      src="./assets/pdf_icons/icon-boat-p3.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`${className} object-contain select-none pointer-events-none`}
    />
  );
}

export function PdfMapPinIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 30" className={className} fill="currentColor" aria-hidden="true">
      {/* Solid map teardrop with hole */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 2C10.9 2 6.8 6.0 6.8 11.0C6.8 16.8 13.8 22.8 15.3 24.1C15.7 24.4 16.3 24.4 16.7 24.1C18.2 22.8 25.2 16.8 25.2 11.0C25.2 6.0 21.1 2 16 2ZM16 14.3C14.1 14.3 12.6 12.8 12.6 10.9C12.6 9.0 14.1 7.5 16 7.5C17.9 7.5 19.4 9.0 19.4 10.9C19.4 12.8 17.9 14.3 16 14.3Z"
      />
      {/* Exact wide oval base platform under the pin tip */}
      <path d="M9.6 20.6C5.6 21.4 3 23.0 3 24.8C3 27.2 8.8 29 16 29C23.2 29 29 27.2 29 24.8C29 23.0 26.4 21.4 22.4 20.6C21.2 21.9 19.7 23.3 18.6 24.2C20.5 24.6 21.5 25.2 21.5 25.5C21.5 26.0 19.1 26.6 16 26.6C12.9 26.6 10.5 26.0 10.5 25.5C10.5 25.2 11.5 24.6 13.4 24.2C12.3 23.3 10.8 21.9 9.6 20.6Z" />
    </svg>
  );
}

export function PdfStarHandIcon({ className = "h-[24px] w-[26px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* 3 rays above star */}
      <line x1="16.5" y1="2.2" x2="16.5" y2="5.4" />
      <line x1="10.4" y1="4.4" x2="12.5" y2="6.6" />
      <line x1="22.6" y1="4.4" x2="20.5" y2="6.6" />
      {/* 5-point star */}
      <path d="M16.5 7.4L18.1 10.7L21.7 11.2L19.1 13.7L19.7 17.3L16.5 15.6L13.3 17.3L13.9 13.7L11.3 11.2L14.9 10.7L16.5 7.4Z" />
      {/* Flat serving tray */}
      <rect x="6" y="19.6" width="21" height="2.4" rx="1.2" />
      {/* Stylized hand underneath tray + sleeve cuff */}
      <path d="M8.5 22.2C8.5 24.5 10.6 26.4 13.5 28.4L17 30.2H27.2V24.6C25.2 24.6 24.4 23.2 24.4 22.2" />
      <path d="M13 22.2L16.5 25.4" />
      <path d="M17.2 22.2L19.5 24.6" />
      <rect x="27.2" y="23.2" width="4.4" height="7.2" rx="1" />
    </svg>
  );
}

export function PdfJumpingFishIcon({ className = "h-[24px] w-[24px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Fishing hook top-right */}
      <path d="M25.5 3.5V9.5C25.5 11.7 23.8 13.2 21.8 13.2C20.4 13.2 19.3 12.2 19.3 10.9" />
      <path d="M19.3 10.9L20.8 11.4" />
      {/* Arched jumping fish reaching up toward the hook */}
      <path d="M18.6 15.8C17.2 13.5 14.3 11.8 10.8 12.8C6.6 14.0 4.5 18.6 6.2 23.0C7.4 26.1 10.9 27.6 14.8 27.4L18.8 29.0L17.6 25.4C19.2 24.2 19.8 22.4 18.5 21.2C16.8 19.7 13.4 20.6 12.4 18.8C11.9 17.8 13.0 16.5 15.2 16.8L18.6 15.8Z" />
      {/* Dorsal fin on left arch */}
      <path d="M7.2 15.2C4.2 16.4 3.4 19.8 5.2 22.2" />
      {/* Eye dot */}
      <circle cx="13.4" cy="14.9" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function PdfKeyIcon({ className = "h-[21px] w-[21px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.4 4.2C14.7 4.2 11.7 7.1 11.7 10.8C11.7 11.6 11.9 12.4 12.1 13.1L4.6 20.6V23.8H8.4V21.4H11.0V18.8H13.4L14.9 17.3C15.9 17.7 17.1 17.9 18.4 17.9C22.1 17.9 25.1 14.9 25.1 11.1C25.1 7.3 22.1 4.2 18.4 4.2Z" />
      <circle cx="19.6" cy="9.6" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
