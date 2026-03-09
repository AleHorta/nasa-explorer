import Card from "./Card";

function AsteroidCard({ asteroid }) {
  const { name, id, diameterMeters, isHazardous, velocityKmH, missDistanceKm, nasaUrl } = asteroid;

  return (
    <Card hoverColor={isHazardous ? "red" : "blue"}>
      <div className="flex flex-col h-full justify-between">
        <div>
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-lg font-bold text-white truncate w-3/4" title={name}> {name} </h2>
            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${isHazardous ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'}`}>
              {isHazardous ? "Peligro" : "Seguro"}
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between border-b border-slate-800 pb-2 text-slate-400 italic">
              <span>ID: {id}</span>
            </div>
            <div className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-500">Diámetro:</span>
              <span className="text-slate-300 font-mono">{diameterMeters.toFixed(1)} m</span>
            </div>
            <div className="flex justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-500">Velocidad:</span>
              <span className="text-slate-300 font-mono">{(velocityKmH / 1000).toFixed(1)}k km/h</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Distancia:</span>
              <span className="text-slate-300 font-mono">{(missDistanceKm / 1000000).toFixed(2)}M km</span>
            </div>
          </div>
        </div>

        <a
          href={nasaUrl} target="_blank" rel="noopener noreferrer"
          className="mt-6 block w-full text-center py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
        >
          Expediente JPL
        </a>
      </div>
    </Card>
  );
}
export default AsteroidCard;