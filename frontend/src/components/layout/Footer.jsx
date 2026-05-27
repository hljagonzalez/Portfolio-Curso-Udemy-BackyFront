import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-slate-900 bg-slate-950/60 py-6">
      <div className="mx-auto max-w-7xl px-6 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} MiPortafolio. Todos los derechos reservados. Desarrollado con React + Vite y MongoDB.
      </div>
    </footer>
  );
}
