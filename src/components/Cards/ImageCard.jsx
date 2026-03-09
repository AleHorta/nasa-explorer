function ImageCard({ title, image, description }) {
  return (
    <div className="group relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-all duration-500 hover:border-emerald-500/40 hover:shadow-[0_0_30px_-10px_rgba(16,185,129,0.2)] hover:-translate-y-1">
      
      {/* Contenedor de Imagen con Zoom */}
      <div className="aspect-square w-full overflow-hidden bg-slate-950">
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
      </div>

      {/* Contenido */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-100 mb-2 truncate group-hover:text-emerald-400 transition-colors">
          {title}
        </h3>

        {description && (
          <p className="text-sm text-slate-400 leading-relaxed line-clamp-3 italic">
            {description}
          </p>
        )}

        {/* Detalle inferior */}
        <div className="mt-4 flex items-center gap-2">
          <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-0 group-hover:w-full transition-all duration-1000 ease-out"></div>
          </div>
        </div>
      </div>

      {/* Badge de coordenadas */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-2 py-1 rounded-md border border-emerald-500/20 backdrop-blur-sm font-mono uppercase tracking-widest">
          Transmitiendo...
        </span>
      </div>
    </div>
  );
}
export default ImageCard;