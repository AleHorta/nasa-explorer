import { useState } from "react";

import useApod from "../hooks/useApod";
import ApodCard from "../components/Cards/ApodCard";

import Loader from "../components/UI/Loader";
import ErrorMessage from "../components/UI/ErrorMessage";

const Home = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const { apod, loading, error } = useApod(selectedDate);
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center p-6 md:p-12">
      
      {/** Encabezado */}
      <header className="flex justify-center mb-6 px-4">
        <section className="w-full max-w-6xl bg-slate-900/40 border border-slate-800 backdrop-blur-md rounded-[2.5rem] p-8 md:p-10 shadow-2xl transition-all hover:border-blue-500/20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            
            {/** PARTE IZQUIERDA: Texto e Informacion */}
            <div className="text-left space-y-2">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-500">
                Explora el espacio
              </h1>
              <p className="text-slate-400 text-base md:text-lg max-w-xl leading-relaxed">
                Viaja a través del cosmos con la <span className="text-blue-400 font-semibold underline decoration-blue-500/30 underline-offset-4">APOD</span>. 
                <span className="block md:inline ml-1 text-slate-500 italic">Descubre los secretos del universo, un día a la vez.</span>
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
                <input
                  id="date-picker"
                  type="date"
                  value={selectedDate || today}
                  min="1995-06-16"
                  max={today}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-blue-400 font-mono text-sm p-2.5 px-5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all cursor-pointer w-full sm:w-auto"
                />
                
                {selectedDate && selectedDate !== today && (
                  <button 
                    onClick={() => setSelectedDate(today)}
                    title="Volver a hoy"
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-500 border border-slate-700 transition-all"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
                  </button>
                )}
              </div>
            </div>

          </div>
        </section>
      </header>
      
      {/** Contenido */}
      <main className="w-full max-w-5xl flex justify-center">
        {loading && (
          <div className="flex flex-col items-center gap-4 py-20">
            <Loader />
            <p className="text-blue-500 animate-pulse font-mono uppercase tracking-tighter">Obteniendo datos...</p>
          </div>
        )}
        
        {error && (
          <div className="w-full max-w-md">
            <ErrorMessage message={`Error en la transmisión: ${error}`} />
          </div>
        )}

        {/** Renderizado de la Card */}
        {!loading && !error && apod ? (
          <div className="w-full animate-in fade-in zoom-in duration-700">
            <ApodCard apod={apod} />
          </div>
        ) : (
          !loading && !error && (
            <p className="text-slate-600 italic">Esperando coordenadas espaciales...</p>
          )
        )}
      </main>
    </div>
  );
};

export default Home;