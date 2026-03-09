import { useState, useEffect } from "react";

function ImageGallery({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fadeState, setFadeState] = useState("opacity-100");

  // Función para cambiar de imagen con efecto de desvanecimiento
  const changeSlide = (newIndex) => {
    if (fadeState === "opacity-0") return; // Bloqueo de clics rápidos
    
    setFadeState("opacity-0"); // Inicia salida
    setTimeout(() => {
      setCurrentIndex(newIndex);
      setFadeState("opacity-100"); // Inicia entrada
    }, 350); 
  };

  const nextSlide = () => {
    const newIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    changeSlide(newIndex);
  };

  const prevSlide = () => {
    const newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    changeSlide(newIndex);
  };

  // Cambiar cada 8 segundos
  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, [currentIndex, fadeState]);

  if (!images || images.length === 0) return null;

  // Extraemos la imagen actual y sus coordenadas de la API
  const currentImg = images[currentIndex];
  const { lat, lon } = currentImg.centroid_coordinates || { lat: 0, lon: 0 };

  return (
    <div className="relative w-full max-w-6xl mx-auto px-4 py-8 group">
      
      {/** Contenedor principal */}
      <div className="relative h-[500px] md:h-[700px] w-full overflow-hidden rounded-[2.5rem] border border-slate-800 bg-black shadow-[0_0_50px_-12px_rgba(16,185,129,0.2)]">
        
        {/** Imagen */}
        <img src={currentImg.url} alt={`Earth view ${currentImg.identifier}`}
          className={`h-full w-full object-contain transition-all duration-500 ease-in-out ${fadeState}`}
        />
        
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-8 md:p-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            
            {/** Datos */}
            <div className={`space-y-4 transition-all duration-500 ${fadeState}`}>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none">
                Vista de la Tierra <span className="text-slate-700">#</span>{currentImg.identifier.slice(-4)}
              </h2>
              
              <div className="flex flex-wrap gap-3 font-mono text-[13px]">
                {/** Fecha */}
                <div className="bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-800 text-slate-300">
                  <span className="text-emerald-500 mr-2">Fecha:</span> {currentImg.date}
                </div>
                
                {/** Coordenadas */}
                <div className="bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-800 text-slate-300">
                  <span className="text-emerald-500 mr-2">Coordenadas:</span> 
                  {lat.toFixed(4)}° N, {lon.toFixed(4)}° E
                </div>
              </div>
            </div>

            {/** Contador del carrucel */}
            <div className="hidden md:flex flex-col items-end gap-2">
              <div className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
                Imagen {String(currentIndex + 1).padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>

        {/** Controles laterales (flechas) */}
        <button onClick={prevSlide} aria-label="Anterior"
          className="absolute left-6 top-1/2 -translate-y-1/2 p-5 rounded-full bg-slate-950/40 border border-slate-800 text-white hover:bg-emerald-500/20 hover:border-emerald-500 transition-all opacity-0 group-hover:opacity-100 backdrop-blur-md"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        
        <button onClick={nextSlide} aria-label="Siguiente"
          className="absolute right-6 top-1/2 -translate-y-1/2 p-5 rounded-full bg-slate-950/40 border border-slate-800 text-white hover:bg-emerald-500/20 hover:border-emerald-500 transition-all opacity-0 group-hover:opacity-100 backdrop-blur-md"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>

      {/** Barra de progreso */}
      <div className="flex justify-center items-center gap-3 mt-10">
        {images.map((_, index) => (
          <button key={index} onClick={() => changeSlide(index)} className={`transition-all duration-500 rounded-full ${
              index === currentIndex 
                ? "w-14 h-2 bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.6)]" 
                : "w-2 h-2 bg-slate-800 hover:bg-slate-600"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
export default ImageGallery;