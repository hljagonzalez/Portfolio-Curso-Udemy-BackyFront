import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Global } from '../../helpers/Global';

export default function Portafolio() {
  const [proyectos, setProyectos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProyectos();
  }, []);

  const getProyectos = async () => {
    try {
      const response = await axios.get(Global.URL_API + 'proyecto/listar');
      if (response.data.status === 'success') {
        setProyectos(response.data.proyectos);
      } else {
        setError('Error al cargar los proyectos.');
      }
    } catch (err) {
      console.error(err);
      setError('No se pudo conectar con el servidor.');
    } finally {
      setCargando(false);
    }
  };

  const eliminarProyecto = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este proyecto?')) {
      try {
        const response = await axios.delete(Global.URL_API + 'proyecto/eliminar/' + id);
        if (response.data.status === 'success') {
          // Filtrar el proyecto eliminado de la lista actual del estado
          setProyectos(proyectos.filter(p => p._id !== id));
        } else {
          alert('No se pudo eliminar el proyecto.');
        }
      } catch (err) {
        console.error(err);
        alert('Error al intentar eliminar el proyecto.');
      }
    }
  };

  if (cargando) {
    return (
      <div className="flex h-64 items-center justify-center text-cyan-400">
        <span className="text-xl font-medium animate-pulse">Cargando proyectos...</span>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-900 pb-6 mb-10">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Proyectos de Portafolio
          </h1>
          <p className="mt-2 text-slate-400 text-sm">
            Gestión completa de proyectos. Puedes ver el detalle, editar o eliminar cada elemento.
          </p>
        </div>
        <Link
          to="/crear-proyecto"
          className="w-full md:w-auto text-center rounded-lg bg-cyan-500 hover:bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-slate-950 tracking-wide transition-colors"
        >
          Crear Nuevo Proyecto
        </Link>
      </div>

      {error && (
        <div className="mb-6 rounded-lg bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-400 text-center">
          {error}
        </div>
      )}

      {proyectos.length === 0 ? (
        <div className="text-center py-20 text-slate-500">
          No hay proyectos creados aún. ¡Crea el primero!
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {proyectos.map((proyecto) => (
            <article 
              key={proyecto._id} 
              className="flex flex-col overflow-hidden rounded-xl border border-slate-900 bg-slate-950/40 hover:border-slate-800 hover:shadow-cyan-500/5 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Imagen del Proyecto */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <img
                  src={
                    proyecto.imagen && proyecto.imagen !== 'default.png'
                      ? Global.URL_API + 'proyecto/imagen/' + proyecto.imagen
                      : 'https://placehold.co/600x400/0f172a/06b6d4?text=Sin+Imagen'
                  }
                  alt={proyecto.nombre}
                  className="h-full w-full object-cover object-center"
                  onError={(e) => {
                    e.target.src = 'https://placehold.co/600x400/0f172a/06b6d4?text=Error+Imagen';
                  }}
                />
                <span className="absolute top-3 right-3 rounded-full bg-slate-950/80 backdrop-blur-md px-3 py-1 text-xs font-semibold text-cyan-400 border border-cyan-400/10">
                  {proyecto.estado}
                </span>
              </div>

              {/* Contenido */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-white tracking-tight line-clamp-1">
                  {proyecto.nombre}
                </h3>
                <p className="mt-3 text-slate-400 text-sm line-clamp-3 flex-1 leading-relaxed">
                  {proyecto.descripcion}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-slate-900/60 pt-4">
                  <div className="flex gap-4">
                    <Link
                      to={`/proyecto/${proyecto._id}`}
                      className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      Detalle
                    </Link>
                    <Link
                      to={`/editar-proyecto/${proyecto._id}`}
                      className="text-xs font-semibold text-slate-400 hover:text-slate-300 transition-colors"
                    >
                      Editar
                    </Link>
                  </div>
                  <button
                    onClick={() => eliminarProyecto(proyecto._id)}
                    className="text-xs font-semibold text-red-400 hover:text-red-300 cursor-pointer transition-colors"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
