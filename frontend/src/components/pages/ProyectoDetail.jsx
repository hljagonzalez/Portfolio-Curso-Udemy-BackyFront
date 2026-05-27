import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Global } from '../../helpers/Global';

export default function ProyectoDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [proyecto, setProyecto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProyecto();
  }, [id]);

  const getProyecto = async () => {
    try {
      const response = await axios.get(Global.URL_API + 'proyecto/detalle/' + id);
      if (response.data.status === 'success') {
        setProyecto(response.data.proyecto);
      } else {
        setError('No se pudo encontrar el proyecto.');
      }
    } catch (err) {
      console.error(err);
      setError('Error al conectar con el servidor.');
    } finally {
      setCargando(false);
    }
  };

  if (cargando) {
    return (
      <div className="flex h-64 items-center justify-center text-cyan-400">
        <span className="text-xl font-medium animate-pulse">Cargando detalles del proyecto...</span>
      </div>
    );
  }

  if (error || !proyecto) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-12 text-center">
        <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-6 text-red-400 mb-6">
          {error || 'El proyecto no existe.'}
        </div>
        <Link to="/portafolio" className="text-cyan-400 hover:text-cyan-300 font-semibold text-sm">
          &larr; Volver al Portafolio
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      {/* Back Link */}
      <div className="mb-6">
        <Link to="/portafolio" className="text-sm font-semibold text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2">
          &larr; Volver al Portafolio
        </Link>
      </div>

      {/* Main Container */}
      <article className="overflow-hidden rounded-2xl border border-slate-900 bg-slate-950/20 shadow-xl">
        {/* Cover Image */}
        <div className="aspect-video w-full overflow-hidden bg-slate-900/60 border-b border-slate-900">
          <img
            src={
              proyecto.imagen && proyecto.imagen !== 'default.png'
                ? Global.URL_API + 'proyecto/imagen/' + proyecto.imagen
                : 'https://placehold.co/800x450/0f172a/06b6d4?text=Sin+Imagen'
            }
            alt={proyecto.nombre}
            className="h-full w-full object-cover object-center"
            onError={(e) => {
              e.target.src = 'https://placehold.co/800x450/0f172a/06b6d4?text=Error+al+Cargar';
            }}
          />
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {proyecto.nombre}
            </h1>
            <span className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-cyan-400 border border-cyan-400/25">
              Estado: {proyecto.estado}
            </span>
          </div>

          <p className="mt-2 text-xs text-slate-500">
            Creado el: {new Date(proyecto.created_at).toLocaleDateString('es-ES', {
              day: '2-digit',
              month: 'long',
              year: 'numeric'
            })}
          </p>

          <div className="mt-8 prose prose-invert max-w-none text-slate-350 leading-relaxed space-y-4">
            <h3 className="text-lg font-semibold text-white">Sobre el proyecto:</h3>
            <p className="whitespace-pre-line">{proyecto.descripcion}</p>
          </div>

          <div className="mt-10 flex gap-4 border-t border-slate-900 pt-6">
            <Link
              to={`/editar-proyecto/${proyecto._id}`}
              className="rounded-lg bg-slate-900 border border-slate-800 text-center flex-1 py-3 text-sm font-semibold text-slate-300 hover:bg-slate-850 hover:text-white transition-colors"
            >
              Editar Proyecto
            </Link>
            <button
              onClick={() => {
                if (window.confirm('¿Deseas eliminar este proyecto?')) {
                  axios.delete(Global.URL_API + 'proyecto/eliminar/' + proyecto._id).then(() => {
                    navigate('/portafolio');
                  });
                }
              }}
              className="rounded-lg bg-red-950/20 border border-red-900/30 text-center flex-1 py-3 text-sm font-semibold text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors cursor-pointer"
            >
              Eliminar Proyecto
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
