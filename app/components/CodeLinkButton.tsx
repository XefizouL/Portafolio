// app/components/CodeLinkButton.tsx
import React from 'react';

// Este componente recibe la URL del repositorio como una 'prop'
export default function CodeLinkButton({ url }: { url: string }) {
  return (
    <a 
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="code-button"
    >
      {/* Icono de código SVG */}
      <svg
        className="code-icon"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>
      Ver Código
    </a>
  );
}