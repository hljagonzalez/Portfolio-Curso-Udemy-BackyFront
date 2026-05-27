import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Global } from '../../helpers/Global';

export default function Crear() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    estado: 'en_desarrollo'
  });
  const [imagen, setImagen] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const [cargando, setCargando] = useState(false);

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

  const guardarProyecto = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje(null);

    try {
      // 1. Guardar datos del proyecto
      const response = await axios.post(Global.URL_API + 'proyecto/crear', form);

      if (response.data.status === 'success') {
        const proyectoId = response.data.proyecto._id;

        // 2. Subir imagen si se seleccionó una
        if (imagen) {
          const formData = new FormData();
          formData.append('file0', imagen);

          const imgResponse = await axios.post(
            Global.URL_API + 'proyecto/subir-imagen/' + proyectoId,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } }
          );

          if (imgResponse.data.status !== 'success') {
            setMensaje({ tipo: 'error', texto: 'Proyecto creado, pero falló la subida de imagen.' });
            setCargando(false);
            return;
          }
        }

        setMensaje({ tipo: 'success', texto: 'Proyecto creado correctamente!' });
        setTimeout(() => {
          navigate('/portafolio');
        }, 1500);
      } else {
        setMensaje({ tipo: 'error', texto: 'No se pudo guardar el proyecto.' });
      }
    } catch (err) {
      console.error(err);
      setMensaje({ tipo: 'error', texto: 'Error de servidor al guardar.' });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <div className="border-b border-slate-900 pb-6 mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          Añadir Proyecto al Portafolio
        </h1>
        <p className="mt-2 text-slate-400 text-sm">
          Completa el formulario para registrar un nuevo proyecto y subir su captura de pantalla.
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

      <form onSubmit={guardarProyecto} className="space-y-6">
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
            placeholder="Ej. Mi Red Social"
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
            placeholder="Describe qué hace tu proyecto, qué tecnologías usaste..."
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
              Imagen del Proyecto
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
            {cargando ? 'Guardando...' : 'Crear Proyecto'}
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
