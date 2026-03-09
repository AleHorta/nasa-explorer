function ApodCard({ apod }) {
  return (
    <div className="group relative w-full overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm shadow-2xl transition-all duration-500 hover:border-blue-500/30">
      
      {/** Contenedor */}
      <div className="flex flex-col lg:flex-row">
        
        {/** PARTE IZQUIERDA: Imagen */}
        <div className="w-full lg:w-[60%] aspect-video lg:aspect-auto lg:h-[600px] overflow-hidden bg-black">
          {apod.media_type === "image" ? (
            <img  src={apod.url} alt={apod.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          ) : (
            <iframe src={apod.url} title={apod.title} className="h-full w-full border-0" allowFullScreen />
          )}
        </div>

        {/** PARTE DERECHA: Texto */}
        <div className="w-full lg:w-[40%] p-8 md:p-12 flex flex-col justify-center bg-gradient-to-br from-slate-900 to-black">
          <div className="mb-6 flex items-center justify-end">
            <span className="rounded-full bg-blue-500/10 px-4 py-1.5 text-xs font-mono font-bold text-blue-400 border border-blue-500/20">
              {apod.date}
            </span>
          </div>
          
          <h2 className="mb-6 text-3xl md:text-4xl font-black text-white leading-tight group-hover:text-blue-400 transition-colors">
            {apod.title}
          </h2>
          
          {/** Scroll para la explicacion si es muy larga */}
          <div className="max-h-[300px] overflow-y-auto pr-4 custom-scrollbar">
            <p className="text-slate-400 leading-relaxed text-sm md:text-base">
              {apod.explanation}
            </p>
          </div>

          {/** Boton */}
          {apod.hdurl && (
            <a href={apod.hdurl} target="_blank" rel="noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] active:scale-95"
            >
              Ver imagen completa
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
export default ApodCard;