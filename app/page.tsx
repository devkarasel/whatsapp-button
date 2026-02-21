// components/WhatsAppButton.jsx
"use client";

import { useState } from "react";

export default function WhatsAppButton({ phoneNumber = "8801340319853", message = "Amigo! I wanna know more about you !" }) {
  const [hovered, setHovered] = useState(false);

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="28" height="28" fill="white">
        <path d="M16 0C7.164 0 0 7.163 0 16c0 2.822.736 5.477 2.027 7.782L0 32l8.437-2.01A15.93 15.93 0 0016 32c8.836 0 16-7.163 16-16S24.836 0 16 0zm0 29.333a13.27 13.27 0 01-6.795-1.867l-.487-.29-5.01 1.195 1.24-4.876-.317-.502A13.24 13.24 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.27-9.846c-.397-.2-2.35-1.16-2.715-1.29-.364-.133-.63-.2-.895.2-.265.396-1.028 1.29-1.26 1.556-.232.264-.464.298-.861.1-.397-.2-1.676-.618-3.192-1.97-1.18-1.052-1.977-2.35-2.209-2.748-.232-.397-.025-.612.174-.81.18-.178.397-.464.596-.696.2-.232.265-.397.397-.662.133-.265.067-.497-.033-.696-.1-.2-.895-2.157-1.226-2.953-.322-.775-.65-.67-.895-.682-.232-.012-.497-.015-.762-.015-.265 0-.696.1-1.06.497-.364.397-1.39 1.358-1.39 3.315 0 1.957 1.424 3.848 1.622 4.114.2.265 2.8 4.274 6.787 5.993.949.41 1.69.655 2.267.838.953.303 1.82.26 2.506.158.764-.113 2.35-.96 2.682-1.888.332-.928.332-1.723.232-1.888-.099-.166-.364-.265-.762-.464z" />
      </svg>
    </a>
  );
}
