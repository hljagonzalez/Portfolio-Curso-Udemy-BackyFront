import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Inicio from './components/pages/Inicio';
import Portafolio from './components/pages/Portafolio';
import Crear from './components/pages/Crear';
import Editar from './components/pages/Editar';
import ProyectoDetail from './components/pages/ProyectoDetail';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
        {/* Estructura / Navegación */}
        <Header />

        {/* Contenido principal */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Navigate to="/inicio" />} />
            <Route path="/inicio" element={<Inicio />} />
            <Route path="/portafolio" element={<Portafolio />} />
            <Route path="/crear-proyecto" element={<Crear />} />
            <Route path="/editar-proyecto/:id" element={<Editar />} />
            <Route path="/proyecto/:id" element={<ProyectoDetail />} />
            <Route path="*" element={
              <div className="flex h-96 items-center justify-center">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-white">404 - Página No Encontrada</h2>
                  <p className="mt-2 text-slate-455">Lo sentimos, esta sección no existe.</p>
                </div>
              </div>
            } />
          </Routes>
        </main>

        {/* Pie de página */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}
