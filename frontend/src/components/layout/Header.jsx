import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <NavLink to="/inicio" className="flex items-center space-x-2">
          <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
            MiPortafolio
          </span>
        </NavLink>

        {/* Navigation Links */}
        <nav className="flex items-center space-x-8 text-sm font-medium">
          <NavLink
            to="/inicio"
            className={({ isActive }) =>
              `transition-colors duration-200 hover:text-cyan-400 ${
                isActive ? 'text-cyan-400 font-semibold' : 'text-slate-300'
              }`
            }
          >
            Inicio
          </NavLink>
          <NavLink
            to="/portafolio"
            className={({ isActive }) =>
              `transition-colors duration-200 hover:text-cyan-400 ${
                isActive ? 'text-cyan-400 font-semibold' : 'text-slate-300'
              }`
            }
          >
            Proyectos
          </NavLink>
          <NavLink
            to="/crear-proyecto"
            className={({ isActive }) =>
              `transition-colors duration-200 hover:text-cyan-400 ${
                isActive ? 'text-cyan-400 font-semibold' : 'text-slate-300'
              }`
            }
          >
            Nuevo Proyecto
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
