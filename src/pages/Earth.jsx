import { useState } from "react";

import useEarthImages from "../hooks/useEarthImages";
import ImageGallery from "../components/Cards/ImageGallery";
import Loader from "../components/UI/Loader";
import Message from "../components/UI/ErrorMessage";

function Earth() {
  // Fechas para límites y valor inicial
  const today = new Date().toISOString().split("T")[0];
  const defaultDate = new Date(Date.now())
    .toISOString()
    .split("T")[0];

  const [selectedDate, setSelectedDate] = useState(defaultDate);

  // Hook que conecta con nasaServices y useFetch
  const { images, loading, error } = useEarthImages(selectedDate);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/** Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-900/40 p-8 rounded-[2.5rem] border border-slate-800 backdrop-blur-md shadow-2xl">

          {/** PARTE IZQUIERDA: Texto e Informacion */}
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tighter bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent">
              DSCOVR's Earth Polychromatic Imaging Camera
            </h1>
            <p className="text-emerald-500/80 font-mono text-xs uppercase tracking-[0.3em] font-bold">
              Lagrange Point L1
            </p>
          </div>

            {/** PARTE DERECHA: Consola de Selección de Fecha */}
            <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-950/60 p-5 rounded-3xl border border-slate-800/50 shadow-inner">
              <div className="flex items-center gap-3 px-2">
                <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></div>
                <label htmlFor="date-picker" className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 whitespace-nowrap">
                  Fecha
                </label>
              </div>
              
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <input id="date-picker" type="date" value={selectedDate || today} min="1995-06-16" max={today} 
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-blue-400 font-mono text-sm p-2.5 px-5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all cursor-pointer w-full sm:w-auto"
                />
                
                {selectedDate && selectedDate !== today && (
                  <button onClick={() => setSelectedDate(today)} title="Volver a hoy"
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-500 border border-slate-700 transition-all"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
                  </button>
                )}
              </div>
            </div>
        </header>

        {/** Contenido */}
        <main className="flex flex-col justify-center">
          
          {/** Error */}
          {error && (
            <div className="mb-6">
              <Message type="error">{error.message || "Error en la telemetría satelital."}</Message>
            </div>
          )}

          {/** Cargando... */}
          {loading ? (
            <div className="py-20 flex justify-center">
              <Loader />
            </div>
          ) : images.length > 0 ? (
            /** Si hay datos */
            <div className="animate-in fade-in zoom-in duration-700">
              <ImageGallery images={images} />
            </div>
          ) : (
            /** No hay datos */
            <div className="bg-slate-900/20 border-2 border-dashed border-slate-800/50 rounded-[3rem] p-20 flex flex-col items-center text-center space-y-6 backdrop-blur-sm">
              <div className="relative flex items-center justify-center grayscale opacity-20 text-6xl">
                📡
              </div>
              <div className="space-y-3 pt-4">
                <h3 className="text-xl font-bold text-slate-400">Fuera de Rango</h3>
                <p className="text-slate-500 max-w-xs mx-auto text-sm">
                  No hay datos para el <span className="text-emerald-500 font-mono">{selectedDate}</span>.
                  <br />
                  Intenta con una fecha previa.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
export default Earth;