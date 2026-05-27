import React from 'react';
import { Link } from 'react-router-dom';

export default function Inicio() {
  const habilidades = [
    "JavaScript (ES6+)", "Node.js", "Express.js", 
    "MongoDB & Mongoose", "React.js", "Tailwind CSS", 
    "Git & GitHub", "REST APIs"
  ];

  return (
    <div className="flex flex-col items-center justify-center px-6 py-16">
      {/* Hero Section */}
      <div className="w-full max-w-4xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
          Hola, soy Julio, un{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
            Desarrollador Full Stack
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          Bienvenido a mi portafolio web. Aquí encontrarás los proyectos que he construido,
          gestionados por una API REST en Node.js y almacenados de forma persistente en MongoDB.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Link
            to="/portafolio"
            className="rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-cyan-500/20 hover:scale-[1.02] transition-all duration-200"
          >
            Ver Proyectos
          </Link>
          <Link
            to="/crear-proyecto"
            className="rounded-lg border border-slate-800 bg-slate-900/50 px-6 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-900 hover:text-white transition-all duration-200"
          >
            Añadir Proyecto
          </Link>
        </div>
      </div>

      {/* Skills Section */}
      <div className="mt-24 w-full max-w-4xl border-t border-slate-900 pt-16">
        <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Mis Habilidades
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {habilidades.map((hab, idx) => (
            <span
              key={idx}
              className="rounded-full bg-slate-900/80 px-4 py-2 text-sm font-medium text-cyan-400 border border-slate-800/60 shadow-sm"
            >
              {hab}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
