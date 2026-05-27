import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { Global } from '../../helpers/Global';

export default function Editar() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    estado: 'en_desarrollo'
  });
  const [imagen, setImagen] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [cargandoProyecto, setCargandoProyecto] = useState(true);

  useEffect(() => {
    getProyecto();
  }, [id]);

  const getProyecto = async () => {
    try {
      const response = await axios.get(Global.URL_API + 'proyecto/detalle/' + id);
      if (response.data.status === 'success') {
        const { nombre, descripcion, estado } = response.data.proyecto;
        setForm({ nombre, descripcion, estado });
      } else {
        setMensaje({ tipo: 'error', texto: 'No se pudo cargar la información del proyecto.' });
      }
    } catch (err) {
      console.error(err);
      setMensaje({ tipo: 'error', texto: 'Error al conectar con el servidor.' });
    } finally {
      setCargandoProyecto(false);
    }
  };

  const cambiarInput = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value
    });
  };

  const cambiarImagen = (e) => {
    setImagen(e.target.files[0]);
  };

  const actualizarProyecto = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje(null);

    try {
      // 1. Actualizar datos del proyecto
      const response = await axios.put(Global.URL_API + 'proyecto/actualizar/' + id, form);

      if (response.data.status === 'success') {
        // 2. Subir imagen si se seleccionó una nueva
        if (imagen) {
          const formData = new FormData();
          formData.append('file0', imagen);

          const imgResponse = await axios.post(
            Global.URL_API + 'proyecto/subir-imagen/' + id,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } }
          );

          if (imgResponse.data.status !== 'success') {
            setMensaje({ tipo: 'error', texto: 'Proyecto actualizado, pero falló la subida de imagen.' });
            setCargando(false);
            return;
          }
        }

        setMensaje({ tipo: 'success', texto: 'Proyecto actualizado correctamente!' });
        setTimeout(() => {
          navigate('/portafolio');
        }, 1500);
      } else {
        setMensaje({ tipo: 'error', texto: 'No se pudo actualizar el proyecto.' });
      }
    } catch (err) {
      console.error(err);
      setMensaje({ tipo: 'error', texto: 'Error de servidor al guardar los cambios.' });
    } finally {
      setCargando(false);
    }
  };

  if (cargandoProyecto) {
    return (
      <div className="flex h-64 items-center justify-center text-cyan-400">
        <span className="text-xl font-medium animate-pulse">Cargando datos del proyecto...</span>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <div className="border-b border-slate-900 pb-6 mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          Editar Proyecto
        </h1>
        <p className="mt-2 text-slate-400 text-sm">
          Modifica los detalles del proyecto seleccionado y sube una nueva imagen si es necesario.
        </p>
      </div>

      {mensaje && (
        <div
          className={`mb-6 rounded-lg p-4 text-sm font-medium text-center ${
            mensaje.tipo === 'success'
              ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
              : 'bg-red-500/10 border border-red-500/20 text-red-400'
          }`}
        >
          {mensaje.texto}
        </div>
      )}

      <form onSubmit={actualizarProyecto} className="space-y-6">
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium text-slate-300">
            Nombre del Proyecto
          </label>
          <input
            type="text"
            name="nombre"
            id="nombre"
            required
            value={form.nombre}
            onChange={cambiarInput}
            className="mt-2 block w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-300 placeholder-slate-600 focus:border-cyan-500 focus:outline-none text-sm"
          />
        </div>

        <div>
          <label htmlFor="descripcion" className="block text-sm font-medium text-slate-300">
            Descripción
          </label>
          <textarea
            name="descripcion"
            id="descripcion"
            rows="5"
            required
            value={form.descripcion}
            onChange={cambiarInput}
            className="mt-2 block w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-300 placeholder-slate-600 focus:border-cyan-500 focus:outline-none text-sm resize-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="estado" className="block text-sm font-medium text-slate-300">
              Estado
            </label>
            <select
              name="estado"
              id="estado"
              value={form.estado}
              onChange={cambiarInput}
              className="mt-2 block w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-300 focus:border-cyan-500 focus:outline-none text-sm"
            >
              <option value="en_desarrollo">En Desarrollo</option>
              <option value="activo">Activo (Mantenimiento)</option>
              <option value="completado">Completado</option>
            </select>
          </div>

          <div>
            <label htmlFor="imagen" className="block text-sm font-medium text-slate-300">
              Nueva Imagen (Opcional)
            </label>
            <input
              type="file"
              name="file0"
              id="imagen"
              onChange={cambiarImagen}
              className="mt-2 block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-slate-900 file:text-cyan-400 hover:file:bg-slate-850 cursor-pointer"
            />
          </div>
        </div>

        <div className="pt-4 flex gap-4">
          <button
            type="submit"
            disabled={cargando}
            className="flex-1 rounded-lg bg-cyan-500 hover:bg-cyan-600 px-5 py-3 text-sm font-semibold text-slate-950 tracking-wide transition-colors disabled:opacity-50 cursor-pointer text-center justify-center flex items-center"
          >
            {cargando ? 'Guardando...' : 'Guardar Cambios'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/portafolio')}
            className="rounded-lg border border-slate-800 bg-slate-900/40 hover:bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-450 hover:text-slate-300 transition-all duration-200 cursor-pointer"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
